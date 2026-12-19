"""Sensor platform for Grocery Hub and its supermarket providers."""

from __future__ import annotations

import re
from typing import Any

from homeassistant import config_entries
from homeassistant.components.sensor import SensorEntity
from homeassistant.const import ATTR_ATTRIBUTION
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import (
    ATTR_ALL_PRICES,
    ATTR_BEST_PRICE,
    ATTR_BEST_STORE,
    ATTR_MATCH_COUNT,
    ATTR_OFFERS,
    ATTR_ON_SALE,
    ATTR_ON_SALE_STORES,
    ATTRIBUTION,
    CONF_PROVIDER_TYPE,
    DOMAIN,
    PROVIDER_HUB,
)
from .hub_coordinator import GroceryHubCoordinator
from .providers.base import BaseGroceryProviderCoordinator


async def async_setup_entry(
    hass: HomeAssistant,
    entry: config_entries.ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Grocery Hub or provider sensor entities."""
    provider_type = str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))
    domain_data = hass.data[DOMAIN]

    if provider_type == PROVIDER_HUB:
        hub: GroceryHubCoordinator = domain_data["hub"]
        entities: list[SensorEntity] = [
            GroceryHubTotalOffersSensor(hub),
        ]
        for fword in hub.product_filters:
            entities.append(GroceryHubWatchlistSensor(hub, fword))
        async_add_entities(entities, update_before_add=False)
        return

    coord: BaseGroceryProviderCoordinator | None = domain_data.get("providers", {}).get(
        entry.entry_id
    )
    if coord is None:
        return
    if coord.provider_key == "penny":
        async_add_entities([PennyReceiptsCountSensor(coord)], update_before_add=False)
    else:
        async_add_entities([ProviderOfferCountSensor(coord)], update_before_add=False)


class GroceryHubTotalOffersSensor(
    CoordinatorEntity[GroceryHubCoordinator], SensorEntity
):
    """Total number of normalized offers across all connected stores."""

    _attr_has_entity_name = True
    _attr_name = "Total Offers"
    _attr_icon = "mdi:tag-multiple"
    _attr_native_unit_of_measurement = "offers"

    def __init__(self, coordinator: GroceryHubCoordinator) -> None:
        """Initialize total offers sensor."""
        super().__init__(coordinator)
        self._attr_unique_id = f"{DOMAIN}_hub_total_offers"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "hub")},
            name="Grocery Hub",
            manufacturer="FaserF",
            model="Unified Supermarket Hub",
        )

    @property
    def native_value(self) -> int:
        """Return total offer count."""
        data = self.coordinator.data or {}
        return int(data.get("total_offers", 0))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return store count and attribution."""
        data = self.coordinator.data or {}
        return {
            "store_count": int(data.get("store_count", 0)),
            "watchlist_count": len(self.coordinator.product_filters),
            ATTR_ATTRIBUTION: ATTRIBUTION,
        }


class GroceryHubWatchlistSensor(
    CoordinatorEntity[GroceryHubCoordinator], SensorEntity
):
    """Tracks best price and store matches for a watched product keyword."""

    _attr_has_entity_name = True
    _attr_icon = "mdi:cart-percent"

    def __init__(self, coordinator: GroceryHubCoordinator, filter_word: str) -> None:
        """Initialize watchlist sensor."""
        super().__init__(coordinator)
        self._filter_word = filter_word
        slug = re.sub(r"[^a-zA-Z0-9_]+", "_", filter_word.lower()).strip("_") or "deal"
        self._attr_unique_id = f"{DOMAIN}_filter_{slug}"
        self._attr_name = f"Deal {filter_word}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "hub")},
            name="Grocery Hub",
            manufacturer="FaserF",
            model="Unified Supermarket Hub",
        )

    def _entry_data(self) -> dict[str, Any]:
        filters = (self.coordinator.data or {}).get("filters") or {}
        return filters.get(self._filter_word) or {}

    @property
    def native_value(self) -> str:
        """Return best price display string or 'No deal'."""
        info = self._entry_data()
        return str(info.get("best_price_display") or "No deal")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return compact match summary (full catalog served via WS API)."""
        info = self._entry_data()
        offers = info.get("offers") or []
        return {
            ATTR_MATCH_COUNT: int(info.get("match_count", 0)),
            ATTR_BEST_PRICE: info.get("best_price"),
            ATTR_BEST_STORE: info.get("best_store"),
            ATTR_ON_SALE: bool(info.get("on_sale")),
            ATTR_ON_SALE_STORES: info.get("on_sale_stores") or [],
            ATTR_ALL_PRICES: [
                {"store": o.get("store_name"), "price": o.get("price_display")}
                for o in offers[:10]
            ],
            ATTR_OFFERS: offers[:5],
            ATTR_ATTRIBUTION: ATTRIBUTION,
        }


class ProviderOfferCountSensor(
    CoordinatorEntity[BaseGroceryProviderCoordinator], SensorEntity
):
    """Offer count sensor for an individual supermarket provider entry."""

    _attr_has_entity_name = True
    _attr_name = "Offers"
    _attr_icon = "mdi:storefront"
    _attr_native_unit_of_measurement = "offers"

    def __init__(self, coordinator: BaseGroceryProviderCoordinator) -> None:
        """Initialize provider offer count sensor."""
        super().__init__(coordinator)
        self._attr_unique_id = f"{DOMAIN}_{coordinator.entry.entry_id}_offers"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, coordinator.entry.entry_id)},
            name=coordinator.market_title,
            manufacturer=coordinator.store_display_name,
            model="Weekly Offers",
        )

    @property
    def native_value(self) -> int:
        """Return offer count."""
        return len(self.coordinator.get_catalog_offers())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return provider metadata."""
        return {
            "provider": self.coordinator.provider_key,
            "coupons_count": len(self.coordinator.get_coupons()),
            ATTR_ATTRIBUTION: ATTRIBUTION,
        }


class PennyReceiptsCountSensor(
    CoordinatorEntity[BaseGroceryProviderCoordinator], SensorEntity
):
    """Receipt count sensor for PENNY eBons."""

    _attr_has_entity_name = True
    _attr_name = "Receipts"
    _attr_icon = "mdi:receipt-text"
    _attr_native_unit_of_measurement = "receipts"

    def __init__(self, coordinator: BaseGroceryProviderCoordinator) -> None:
        """Initialize PENNY receipts count sensor."""
        super().__init__(coordinator)
        self._attr_unique_id = f"{DOMAIN}_{coordinator.entry.entry_id}_receipts"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, coordinator.entry.entry_id)},
            name=coordinator.market_title,
            manufacturer="PENNY",
            model="eBon Receipts",
        )

    @property
    def native_value(self) -> int:
        """Return receipt count."""
        return len(self.coordinator.get_receipts())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return total spend across stored receipts."""
        receipts = self.coordinator.get_receipts()
        total = sum(r.total or 0.0 for r in receipts)
        return {
            "total_spent": round(total, 2),
            ATTR_ATTRIBUTION: ATTRIBUTION,
        }
