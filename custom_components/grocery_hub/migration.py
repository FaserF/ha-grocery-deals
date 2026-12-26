"""Automatic legacy supermarket migration using centralized migration_base."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.config_entries import ConfigEntryDisabler
from homeassistant.core import HomeAssistant

from .const import (
    CONF_LEGACY_CLEANUP_MODE,
    CONF_MIGRATED_FROM,
    CONF_PROVIDER_TYPE,
    CONF_REMOVE_LEGACY_MARKETPLACE_REPOS,
    DEFAULT_LEGACY_CLEANUP_MODE,
    DOMAIN,
    LEGACY_MARKETPLACE_REPOS,
    PROVIDER_HUB,
)

_LOGGER = logging.getLogger(__name__)

_DOMAIN_TO_PROVIDER: dict[str, str] = {
    "grocery_deals": PROVIDER_HUB,
    "rewe": "rewe",
    "edeka": "edeka",
    "lidl": "lidl",
    "aldi": "aldi",
    "norma": "norma",
    "penny": "penny",
}


def _dedup_key(provider_type: str, data: dict[str, Any]) -> str:
    """Compute a stable deduplication key for a migrated entry."""
    if provider_type == PROVIDER_HUB:
        return "hub:primary"
    for field_name in (
        "market_id",
        "store_id",
        "store_key",
        "account_key",
        "rewe_id",
        "email",
        "zip_code",
        "region",
    ):
        val = str(data.get(field_name) or "").strip().lower()
        if val:
            return f"{provider_type}:{val}"
    return f"{provider_type}:{str(data.get('name') or 'default').strip().lower()}"


def _get_hub_migration_options(hass: HomeAssistant) -> tuple[str, bool]:
    """Read migration cleanup preferences from the Hub config entry if present."""
    for entry in hass.config_entries.async_entries(DOMAIN):
        if str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB)) == PROVIDER_HUB:
            opts = dict(entry.options or {})
            mode = str(opts.get(CONF_LEGACY_CLEANUP_MODE, DEFAULT_LEGACY_CLEANUP_MODE))
            remove_repos = bool(opts.get(CONF_REMOVE_LEGACY_MARKETPLACE_REPOS, False))
            return mode, remove_repos
    return DEFAULT_LEGACY_CLEANUP_MODE, False


async def async_migrate_legacy_entries(
    hass: HomeAssistant, *, cleanup_mode: str | None = None
) -> int:
    """Migrate active entries from all 7 legacy domains and clean them up automatically."""
    configured_mode, remove_marketplace_repos = _get_hub_migration_options(hass)
    mode = cleanup_mode or configured_mode

    try:
        from faserf_ha_templates.migration_base import (
            async_cleanup_legacy_marketplace_repos,
            async_migrate_legacy_domain_entries,
        )

        result = await async_migrate_legacy_domain_entries(
            hass,
            target_domain=DOMAIN,
            domain_to_provider=_DOMAIN_TO_PROVIDER,
            dedup_fn=_dedup_key,
            provider_type_key=CONF_PROVIDER_TYPE,
            migrated_from_key=CONF_MIGRATED_FROM,
            cleanup_mode=mode,
            load_legacy_store=True,
            create_repair_issue=True,
        )
        if remove_marketplace_repos:
            await async_cleanup_legacy_marketplace_repos(
                hass,
                LEGACY_MARKETPLACE_REPOS,
                ensure_repo="FaserF/ha-grocery-deals",
                wait_for_startup=False,
            )
        return len(result.get("migrated", []))
    except ImportError:
        _LOGGER.debug(
            "faserf_ha_templates.migration_base unavailable; using built-in fallback"
        )

    # Built-in fallback when running against an older faserf-ha-templates wheel
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get("_legacy_entries_migrated"):
        return 0
    domain_data["_legacy_entries_migrated"] = True
    migrated = 0
    for legacy_domain, provider_type in _DOMAIN_TO_PROVIDER.items():
        for entry in hass.config_entries.async_entries(legacy_domain):
            if entry.disabled_by is not None:
                continue
            data = dict(entry.data or {})
            data[CONF_PROVIDER_TYPE] = provider_type
            data[CONF_MIGRATED_FROM] = f"{legacy_domain}:{entry.entry_id}"
            await hass.config_entries.flow.async_init(
                DOMAIN,
                context={"source": "import"},
                data={
                    "title": entry.title or provider_type.upper(),
                    "data": data,
                    "options": dict(entry.options or {}),
                    "unique_id": getattr(entry, "unique_id", None),
                },
            )
            if mode == "remove":
                await hass.config_entries.async_remove(entry.entry_id)
            elif mode == "disable":
                await hass.config_entries.async_set_disabled_by(
                    entry.entry_id, ConfigEntryDisabler.USER
                )
            migrated += 1
    return migrated
