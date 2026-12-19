"""Automatic one-time migration from legacy supermarket integrations into Grocery Hub."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.config_entries import ConfigEntryDisabler
from homeassistant.core import HomeAssistant
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers import storage

from .const import (
    CONF_MIGRATED_FROM,
    CONF_PROVIDER_TYPE,
    DOMAIN,
    LEGACY_DOMAINS,
    PROVIDER_HUB,
)

_LOGGER = logging.getLogger(__name__)
_MIGRATED_FLAG = "_legacy_entries_migrated"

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


async def _load_legacy_store_data(
    hass: HomeAssistant, domain: str, entry_id: str
) -> dict[str, Any]:
    """Load optional token/cache store from a legacy integration."""
    for key in (f"{domain}_tokens_{entry_id}", f"{domain}_{entry_id}"):
        try:
            store: storage.Store[dict[str, Any]] = storage.Store(hass, 1, key)
            loaded = await store.async_load()
            if isinstance(loaded, dict):
                return loaded
        except Exception as err:
            _LOGGER.debug("Skipping legacy store %s: %s", key, err)
    return {}


async def async_migrate_legacy_entries(hass: HomeAssistant) -> int:
    """Migrate active entries from all 7 legacy domains into grocery_hub once."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get(_MIGRATED_FLAG):
        return 0
    domain_data[_MIGRATED_FLAG] = True

    existing_keys: set[str] = {
        _dedup_key(
            str(e.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB)),
            dict(e.data),
        )
        for e in hass.config_entries.async_entries(DOMAIN)
    }

    migrated_sources: list[str] = []
    for legacy_domain in LEGACY_DOMAINS:
        provider_type = _DOMAIN_TO_PROVIDER[legacy_domain]
        entries = [
            e
            for e in hass.config_entries.async_entries(legacy_domain)
            if e.disabled_by is None
        ]
        for entry in entries:
            data = dict(entry.data or {})
            options = dict(entry.options or {})
            key = _dedup_key(provider_type, data)
            if key in existing_keys:
                _LOGGER.info(
                    "Disabling duplicate legacy %s entry %s (already in grocery_hub)",
                    legacy_domain,
                    entry.entry_id,
                )
                await hass.config_entries.async_set_disabled_by(
                    entry.entry_id, ConfigEntryDisabler.USER
                )
                continue

            legacy_cache = await _load_legacy_store_data(
                hass, legacy_domain, entry.entry_id
            )
            if legacy_cache and "refresh_token" in legacy_cache:
                data.setdefault("refresh_token", legacy_cache["refresh_token"])

            data[CONF_PROVIDER_TYPE] = provider_type
            data[CONF_MIGRATED_FROM] = f"{legacy_domain}:{entry.entry_id}"
            title = entry.title or f"{provider_type.upper()} (Migrated)"

            try:
                await hass.config_entries.flow.async_init(
                    DOMAIN,
                    context={"source": "import"},
                    data={
                        "title": title,
                        "data": data,
                        "options": options,
                    },
                )
                existing_keys.add(key)
                migrated_sources.append(f"{legacy_domain} ({title})")
                await hass.config_entries.async_set_disabled_by(
                    entry.entry_id, ConfigEntryDisabler.USER
                )
            except Exception as err:
                _LOGGER.warning(
                    "Failed to migrate legacy %s entry %s: %s",
                    legacy_domain,
                    entry.entry_id,
                    err,
                )

    if migrated_sources:
        ir.async_create_issue(
            hass,
            DOMAIN,
            "legacy_entries_migrated",
            is_fixable=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key="legacy_entries_migrated",
            translation_placeholders={
                "count": str(len(migrated_sources)),
                "sources": ", ".join(migrated_sources[:8]),
            },
        )
        _LOGGER.info(
            "Migrated %d legacy supermarket entries into %s: %s",
            len(migrated_sources),
            DOMAIN,
            ", ".join(migrated_sources),
        )
    return len(migrated_sources)
