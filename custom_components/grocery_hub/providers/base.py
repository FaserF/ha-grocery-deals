"""Base provider coordinator for unified Grocery Hub supermarket modules."""

from __future__ import annotations

import logging
from datetime import timedelta
from typing import Any

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers import storage
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from ..const import (
    CONF_CARD_NUMBER,
    CONF_UPDATE_INTERVAL,
    DEFAULT_UPDATE_INTERVAL,
    DOMAIN,
)
from ..models import CatalogOffer, CouponInfo, LoyaltyCardInfo, ReceiptInfo

try:
    from homeassistant.helpers.update_coordinator import (
        UpdateFailedUnreachable,  # type: ignore[attr-defined]
    )
except ImportError:
    UpdateFailedUnreachable = UpdateFailed  # type: ignore[misc,assignment]

_LOGGER = logging.getLogger(__name__)


def is_network_error(err: Exception) -> bool:
    """Return True if an exception represents a transient network/connectivity error."""
    name = type(err).__name__.lower()
    msg = str(err).lower()
    return any(
        token in name or token in msg
        for token in (
            "timeout",
            "timed out",
            "connection",
            "connecterror",
            "network",
            "unreachable",
            "name or service not known",
            "dns",
            "clienterror",
        )
    )


class BaseGroceryProviderCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Shared base coordinator with caching and normalized catalog accessors."""

    provider_key: str = "generic"
    store_display_name: str = "Store"

    def __init__(
        self,
        hass: HomeAssistant,
        entry: config_entries.ConfigEntry,
        *,
        name: str,
        default_interval_hours: int = DEFAULT_UPDATE_INTERVAL,
    ) -> None:
        """Initialize base provider coordinator."""
        self.entry = entry
        config = {**entry.data, **entry.options}
        interval_hours = max(
            1, int(config.get(CONF_UPDATE_INTERVAL, default_interval_hours))
        )
        self.store: storage.Store[dict[str, Any]] = storage.Store(
            hass, 1, f"{DOMAIN}_{self.provider_key}_{entry.entry_id}"
        )
        self.last_success: str | None = None
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=name,
            update_interval=timedelta(hours=interval_hours),
        )

    @property
    def card_number(self) -> str | None:
        """Return configured loyalty card number if present."""
        val = self.entry.options.get(CONF_CARD_NUMBER) or self.entry.data.get(
            CONF_CARD_NUMBER
        )
        return str(val).strip() if val else None

    @property
    def market_title(self) -> str:
        """Return friendly market label."""
        return self.entry.title or self.store_display_name

    async def async_load_cache(self) -> None:
        """Restore last cached payload from HA storage for fast restarts."""
        try:
            cache = await self.store.async_load()
            if isinstance(cache, dict) and cache:
                self.data = cache
                self.last_success = cache.get("last_success")
        except Exception as err:
            _LOGGER.debug(
                "Could not load cache for %s (%s): %s",
                self.provider_key,
                self.entry.entry_id,
                err,
            )

    async def async_save_cache(self, payload: dict[str, Any]) -> None:
        """Persist payload to HA storage with timestamp."""
        now_iso = dt_util.now().isoformat()
        payload["last_success"] = now_iso
        self.last_success = now_iso
        try:
            await self.store.async_save(payload)
        except Exception as err:
            _LOGGER.debug(
                "Could not save cache for %s (%s): %s",
                self.provider_key,
                self.entry.entry_id,
                err,
            )

    def get_catalog_offers(self) -> list[CatalogOffer]:
        """Return normalized CatalogOffer items for the Blätterkatalog UI."""
        return []

    def get_loyalty_card(self) -> LoyaltyCardInfo | None:
        """Return loyalty card metadata if configured."""
        return None

    def get_coupons(self) -> list[CouponInfo]:
        """Return digital coupons if supported by this provider."""
        return []

    def get_receipts(self) -> list[ReceiptInfo]:
        """Return digital receipts (e.g. PENNY eBons) if supported."""
        return []

    async def async_activate_coupon(self, coupon_id: str) -> bool:
        """Activate a digital coupon if supported by this provider."""
        return False
