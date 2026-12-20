"""Binary sensor platform for Grocery Hub."""

from __future__ import annotations

from homeassistant import config_entries
from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import CONF_PROVIDER_TYPE, DOMAIN, PROVIDER_HUB
from .hub_coordinator import GroceryHubCoordinator


async def async_setup_entry(
    hass: HomeAssistant,
    entry: config_entries.ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Grocery Hub binary sensors."""
    provider_type = str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))
    if provider_type != PROVIDER_HUB:
        return
    hub: GroceryHubCoordinator = hass.data[DOMAIN]["hub"]
    async_add_entities(
        [GroceryHubDealsActiveBinarySensor(hub)], update_before_add=False
    )


class GroceryHubDealsActiveBinarySensor(
    CoordinatorEntity[GroceryHubCoordinator], BinarySensorEntity
):
    """Indicates whether any watchlist item currently has an active deal."""

    _attr_has_entity_name = True
    _attr_name = "Watchlist Deals Active"
    _attr_icon = "mdi:sale"

    def __init__(self, coordinator: GroceryHubCoordinator) -> None:
        """Initialize binary sensor."""
        super().__init__(coordinator)
        self._attr_unique_id = f"{DOMAIN}_hub_watchlist_active"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "hub")},
            name="Grocery Hub",
            manufacturer="FaserF",
            model="Unified Supermarket Hub",
        )

    @property
    def is_on(self) -> bool:
        """Return True if at least one watched item is currently on sale."""
        filters = (self.coordinator.data or {}).get("filters") or {}
        return any(bool(info.get("on_sale")) for info in filters.values())
