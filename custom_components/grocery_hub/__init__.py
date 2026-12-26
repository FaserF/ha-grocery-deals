"""Grocery Hub – Unified Home Assistant Supermarket Hub & Blätterkatalog."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant import config_entries, core
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.helpers import config_validation as cv

from .const import (
    CONF_PROVIDER_TYPE,
    CONF_SHOW_IN_SIDEBAR,
    DEFAULT_SHOW_IN_SIDEBAR,
    DOMAIN,
    PLATFORMS,
    PROVIDER_ALDI,
    PROVIDER_EDEKA,
    PROVIDER_HUB,
    PROVIDER_LIDL,
    PROVIDER_NORMA,
    PROVIDER_PENNY,
    PROVIDER_REWE,
)
from .frontend import async_setup_frontend
from .hub_coordinator import GroceryHubCoordinator
from .image_proxy import GroceryImageProxyView
from .migration import async_migrate_legacy_entries
from .pii_migration import async_sanitize_entry_and_registry
from .providers.aldi import AldiProviderCoordinator
from .providers.edeka import EdekaProviderCoordinator
from .providers.lidl import LidlProviderCoordinator
from .providers.lidl.views import LidlReceiptView
from .providers.norma import NormaProviderCoordinator
from .providers.penny import PennyProviderCoordinator
from .providers.rewe import ReweProviderCoordinator
from .ws_api import async_register_ws_commands
from .ws_options import async_register_ws_options

_LOGGER = logging.getLogger(__name__)
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

_PROVIDER_MAP: dict[str, Any] = {
    PROVIDER_REWE: ReweProviderCoordinator,
    PROVIDER_EDEKA: EdekaProviderCoordinator,
    PROVIDER_LIDL: LidlProviderCoordinator,
    PROVIDER_ALDI: AldiProviderCoordinator,
    PROVIDER_NORMA: NormaProviderCoordinator,
    PROVIDER_PENNY: PennyProviderCoordinator,
}


async def async_setup(hass: core.HomeAssistant, config: dict[str, Any]) -> bool:
    """Set up global Grocery Hub HTTP views, WS API, services, and migration."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    domain_data.setdefault("providers", {})

    if not domain_data.get("_globals_registered"):
        domain_data["_globals_registered"] = True
        hass.http.register_view(GroceryImageProxyView(hass))
        hass.http.register_view(LidlReceiptView(hass))
        async_register_ws_commands(hass)
        async_register_ws_options(hass)

        async def _svc_refresh_all(call: core.ServiceCall) -> None:
            for coord in hass.data.get(DOMAIN, {}).get("providers", {}).values():
                await coord.async_request_refresh()
            if hub := hass.data.get(DOMAIN, {}).get("hub"):
                await hub.async_request_refresh()

        async def _svc_activate_coupon(call: core.ServiceCall) -> None:
            coupon_id = str(call.data.get("coupon_id") or "")
            entry_id = call.data.get("entry_id")
            providers = hass.data.get(DOMAIN, {}).get("providers", {})
            if entry_id and entry_id in providers:
                await providers[entry_id].async_activate_coupon(coupon_id)
                return
            for coord in providers.values():
                if await coord.async_activate_coupon(coupon_id):
                    return

        hass.services.async_register(DOMAIN, "refresh_all", _svc_refresh_all)
        hass.services.async_register(DOMAIN, "activate_coupon", _svc_activate_coupon)

        async def _run_migration(_event: Any = None) -> None:
            await async_migrate_legacy_entries(hass)

        if hass.is_running:
            hass.async_create_task(_run_migration())
        else:
            hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _run_migration)

    return True


async def async_setup_entry(
    hass: core.HomeAssistant, entry: config_entries.ConfigEntry
) -> bool:
    """Set up a Grocery Hub or supermarket provider config entry."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    domain_data.setdefault("providers", {})
    provider_type = str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))
    await async_sanitize_entry_and_registry(hass, entry, "Grocery Hub")

    if provider_type == PROVIDER_HUB:
        hub = GroceryHubCoordinator(hass, entry)
        await hub.async_load_cache()
        domain_data["hub"] = hub
        domain_data[entry.entry_id] = hub

        entry.async_on_unload(entry.add_update_listener(_async_update_options))
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

        entry.async_create_background_task(
            hass,
            hub.async_refresh(),
            f"{DOMAIN}_hub_first_refresh_{entry.entry_id}",
        )
        show_sidebar = bool(
            entry.options.get(CONF_SHOW_IN_SIDEBAR, DEFAULT_SHOW_IN_SIDEBAR)
        )
        entry.async_on_unload(
            await async_setup_frontend(hass, show_in_sidebar=show_sidebar)
        )
        _schedule_ecosystem_registration(hass, entry, hub)
        return True

    coord_cls = _PROVIDER_MAP.get(provider_type)
    if coord_cls is None:
        _LOGGER.error("Unknown Grocery Hub provider_type: %s", provider_type)
        return False

    coord = coord_cls(hass, entry)
    await coord.async_load_cache()
    domain_data["providers"][entry.entry_id] = coord
    domain_data[entry.entry_id] = coord

    entry.async_on_unload(entry.add_update_listener(_async_update_options))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    async def _initial_provider_refresh() -> None:
        await coord.async_refresh()
        if hub := domain_data.get("hub"):
            await hub.async_request_refresh()

    entry.async_create_background_task(
        hass,
        _initial_provider_refresh(),
        f"{DOMAIN}_{provider_type}_first_refresh_{entry.entry_id}",
    )
    return True


async def _async_update_options(
    hass: core.HomeAssistant, entry: config_entries.ConfigEntry
) -> None:
    """Reload entry when options change."""
    await hass.config_entries.async_reload(entry.entry_id)


def _schedule_ecosystem_registration(
    hass: core.HomeAssistant,
    entry: config_entries.ConfigEntry,
    hub: GroceryHubCoordinator,
) -> None:
    """Register Grocery Hub on the FaserF ecosystem bus & HA Sentinel."""

    def _counters(
        _hass: core.HomeAssistant, entries: list[config_entries.ConfigEntry]
    ) -> dict[str, Any]:
        offers = hub.get_all_offers()
        return {
            "configured_entries": len(entries),
            "offers": len(offers),
            "stores": len(hub.get_store_summaries(offers)),
            "receipts": len(hub.get_all_receipts()),
        }

    async def _register() -> None:
        try:
            from faserf_ha_templates.ecosystem import (
                async_register_faserf_integration,
            )

            await async_register_faserf_integration(
                hass,
                entry,
                capabilities={"receipts_producer", "offers_provider"},
                counters_fn=_counters,
            )
            return
        except ImportError:
            _LOGGER.debug("faserf_ha_templates.ecosystem unavailable; trying sentinel")
        try:
            from faserf_ha_templates.ha_sentinel_discovery import (
                async_register_with_ha_sentinel,
            )

            await async_register_with_ha_sentinel(hass, entry, counters_fn=_counters)
        except Exception as err:
            _LOGGER.debug("HA Sentinel discovery helper skipped: %s", err)

    entry.async_create_background_task(
        hass, _register(), f"{DOMAIN}_ecosystem_{entry.entry_id}"
    )


async def async_unload_entry(
    hass: core.HomeAssistant, entry: config_entries.ConfigEntry
) -> bool:
    """Unload a Grocery Hub or provider config entry cleanly."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        domain_data = hass.data.get(DOMAIN, {})
        domain_data.pop(entry.entry_id, None)
        domain_data.get("providers", {}).pop(entry.entry_id, None)
        if (
            domain_data.get("hub")
            and domain_data["hub"].entry.entry_id == entry.entry_id
        ):
            domain_data.pop("hub", None)
    return unload_ok
