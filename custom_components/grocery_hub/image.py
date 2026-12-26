"""Image platform exposing cashier-ready Loyalty Card QR codes."""

from __future__ import annotations

import hashlib
import io
from typing import Any

from homeassistant import config_entries
from homeassistant.components.image import ImageEntity
from homeassistant.const import ATTR_ATTRIBUTION
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity
from homeassistant.util import dt as dt_util

from .const import ATTRIBUTION, CONF_PROVIDER_TYPE, DOMAIN, PROVIDER_HUB
from .providers.base import BaseGroceryProviderCoordinator


async def async_setup_entry(
    hass: HomeAssistant,
    entry: config_entries.ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Loyalty Card QR ImageEntity for providers that have a card number."""
    if str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB)) == PROVIDER_HUB:
        return
    coord: BaseGroceryProviderCoordinator | None = (
        hass.data[DOMAIN].get("providers", {}).get(entry.entry_id)
    )
    if coord is not None and coord.get_loyalty_card() is not None:
        async_add_entities([LoyaltyCardQrImage(hass, coord)], update_before_add=False)


class LoyaltyCardQrImage(
    CoordinatorEntity[BaseGroceryProviderCoordinator], ImageEntity
):
    """High-contrast PNG QR code entity for supermarket loyalty cards."""

    _attr_icon = "mdi:qrcode-scan"
    _attr_has_entity_name = True
    _attr_name = "Loyalty Card QR Code"
    _unrecorded_attributes = frozenset({"loyalty_id"})

    def __init__(
        self, hass: HomeAssistant, coordinator: BaseGroceryProviderCoordinator
    ) -> None:
        """Initialize loyalty card QR image entity."""
        CoordinatorEntity.__init__(self, coordinator)
        ImageEntity.__init__(self, hass)
        self._attr_unique_id = f"{DOMAIN}_{coordinator.entry.entry_id}_loyalty_qr"
        self._attr_access_token = hashlib.sha256(
            self._attr_unique_id.encode("utf-8")
        ).hexdigest()[:32]
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, coordinator.entry.entry_id)},
            name=coordinator.market_title,
            manufacturer=coordinator.store_display_name,
        )
        self._cached_png: bytes | None = None
        self._cached_id: str | None = None
        if self.loyalty_id:
            self._attr_image_last_updated = dt_util.now()

    @property
    def loyalty_id(self) -> str | None:
        """Return active loyalty card number."""
        card = self.coordinator.get_loyalty_card()
        return card.card_number if card else None

    @property
    def available(self) -> bool:
        """Return True if a loyalty card number is present."""
        return bool(self.loyalty_id)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Return loyalty metadata attributes."""
        return {
            "provider": self.coordinator.provider_key,
            ATTR_ATTRIBUTION: ATTRIBUTION,
        }

    def _generate_qr_png(self, text: str) -> bytes:
        """Lazy-import qrcode and render cashier-friendly PNG."""
        import qrcode  # type: ignore[import-untyped]

        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=12,
            border=4,
        )
        qr.add_data(text)
        qr.make(fit=True)
        img = qr.make_image(fill_color="black", back_color="white")
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        return buf.getvalue()

    async def async_image(self) -> bytes | None:
        """Return PNG bytes for the loyalty card QR code."""
        lid = self.loyalty_id
        if not lid:
            return None
        if self._cached_png is None or self._cached_id != lid:
            self._cached_png = await self.hass.async_add_executor_job(
                self._generate_qr_png, lid
            )
            self._cached_id = lid
            self._attr_image_last_updated = dt_util.now()
        return self._cached_png
