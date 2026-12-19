"""Button platform for Grocery Hub manual refresh."""

from __future__ import annotations

from homeassistant import config_entries
from homeassistant.components.button import ButtonEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_PROVIDER_TYPE, DOMAIN, PROVIDER_HUB


async def async_setup_entry(
    hass: HomeAssistant,
    entry: config_entries.ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up refresh buttons for Hub or store providers."""
    provider_type = str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))
    if provider_type == PROVIDER_HUB:
        async_add_entities([GroceryHubRefreshButton(hass, entry)])
    else:
        async_add_entities([ProviderRefreshButton(hass, entry)])


class GroceryHubRefreshButton(ButtonEntity):
    """Triggers a refresh of all configured providers and the Hub."""

    _attr_has_entity_name = True
    _attr_name = "Refresh All Stores"
    _attr_icon = "mdi:refresh"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize hub refresh button."""
        self.hass = hass
        self._attr_unique_id = f"{DOMAIN}_hub_refresh"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "hub")},
            name="Grocery Hub",
            manufacturer="FaserF",
            model="Unified Supermarket Hub",
        )

    async def async_press(self) -> None:
        """Refresh all providers then recompute Hub aggregation."""
        domain_data = self.hass.data.get(DOMAIN, {})
        for coord in domain_data.get("providers", {}).values():
            await coord.async_request_refresh()
        if hub := domain_data.get("hub"):
            await hub.async_request_refresh()


class ProviderRefreshButton(ButtonEntity):
    """Triggers a refresh of a single supermarket provider."""

    _attr_has_entity_name = True
    _attr_name = "Refresh Offers"
    _attr_icon = "mdi:refresh"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize provider refresh button."""
        self.hass = hass
        self._entry = entry
        self._attr_unique_id = f"{DOMAIN}_{entry.entry_id}_refresh"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title or "Store",
        )

    async def async_press(self) -> None:
        """Refresh this provider and notify the Hub."""
        domain_data = self.hass.data.get(DOMAIN, {})
        if coord := domain_data.get("providers", {}).get(self._entry.entry_id):
            await coord.async_request_refresh()
        if hub := domain_data.get("hub"):
            await hub.async_request_refresh()
