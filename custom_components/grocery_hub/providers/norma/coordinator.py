"""Norma provider coordinator for Grocery Hub."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import UpdateFailed

from ...const import CONF_MARKET_ID
from ...models import CatalogOffer, CouponInfo, LoyaltyCardInfo, build_offer
from ..base import (
    BaseGroceryProviderCoordinator,
    UpdateFailedUnreachable,
    is_network_error,
)
from .api import NormaAPIClient

_LOGGER = logging.getLogger(__name__)


class NormaProviderCoordinator(BaseGroceryProviderCoordinator):
    """Fetches weekly discounts and coupons from Norma API."""

    provider_key = "norma"
    store_display_name = "Norma"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize Norma coordinator."""
        super().__init__(hass, entry, name=f"Norma ({entry.title or 'Store'})")
        self.store_id = str(
            entry.data.get(CONF_MARKET_ID) or entry.data.get("store_id") or "default"
        )
        self._client = NormaAPIClient(
            username=entry.options.get("username") or entry.data.get("username"),
            password=entry.options.get("password") or entry.data.get("password"),
        )

    async def _async_update_data(self) -> dict[str, Any]:
        """Fetch weekly offers from Norma."""
        try:
            raw = await self.hass.async_add_executor_job(
                self._client.get_offers, self.store_id
            )
        except Exception as err:
            if is_network_error(err):
                raise UpdateFailedUnreachable(f"Norma unreachable: {err}") from err
            raise UpdateFailed(f"Norma update failed: {err}") from err

        payload: dict[str, Any] = (
            dict(raw) if isinstance(raw, dict) else {"categories": []}
        )
        await self.async_save_cache(payload)
        return payload

    def get_catalog_offers(self) -> list[CatalogOffer]:
        """Return normalized CatalogOffer items for Norma."""
        data = self.data or {}
        valid_until = str(data.get("valid_until") or "")
        offers: list[CatalogOffer] = []
        for cat in data.get("categories") or []:
            if not isinstance(cat, dict):
                continue
            cat_title = str(cat.get("title") or "")
            for item in cat.get("offers") or []:
                if not isinstance(item, dict):
                    continue
                title = str(item.get("title") or item.get("product") or "").strip()
                if not title:
                    continue
                offers.append(
                    build_offer(
                        provider="norma",
                        entry_id=self.entry.entry_id,
                        market_title=self.market_title,
                        title=title,
                        category=cat_title,
                        price_raw=item.get("price"),
                        old_price_raw=item.get("old_price"),
                        discount_badge=str(item.get("discount") or ""),
                        base_price=str(
                            item.get("subtitle") or item.get("base_price") or ""
                        ),
                        image_url=str(
                            item.get("image") or item.get("picture_link") or ""
                        ),
                        valid_until=str(item.get("valid_until") or valid_until),
                    )
                )
        return offers

    def get_loyalty_card(self) -> LoyaltyCardInfo | None:
        """Return Norma loyalty card if configured."""
        if not self.card_number:
            return None
        return LoyaltyCardInfo(
            provider="norma",
            store_name="Norma",
            entry_id=self.entry.entry_id,
            title=self.market_title,
            card_number=self.card_number,
        )

    def get_coupons(self) -> list[CouponInfo]:
        """Return Norma coupons if present."""
        coupons: list[CouponInfo] = []
        for idx, c in enumerate((self.data or {}).get("coupons") or []):
            if not isinstance(c, dict):
                continue
            coupons.append(
                CouponInfo(
                    id=str(c.get("id") or f"norma_{idx}"),
                    provider="norma",
                    store_name="Norma",
                    entry_id=self.entry.entry_id,
                    title=str(c.get("title") or "Norma Coupon"),
                    discount=str(c.get("discount") or ""),
                    description=str(c.get("description") or ""),
                    valid_until=str(c.get("valid_until") or ""),
                )
            )
        return coupons
