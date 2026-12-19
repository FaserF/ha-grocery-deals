"""EDEKA & Netto Marken-Discount provider coordinator for Grocery Hub."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import UpdateFailed

from ...const import CONF_MARKET_ID
from ...models import CatalogOffer, LoyaltyCardInfo, build_offer
from ..base import (
    BaseGroceryProviderCoordinator,
    UpdateFailedUnreachable,
    is_network_error,
)
from .api import EdekaAPIClient
from .netto_api import NettoAPIClient

_LOGGER = logging.getLogger(__name__)


class EdekaProviderCoordinator(BaseGroceryProviderCoordinator):
    """Fetches weekly offers from EDEKA Mobile B2C API or Netto Marken-Discount."""

    provider_key = "edeka"
    store_display_name = "EDEKA"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize EDEKA / Netto coordinator."""
        self.market_id = str(entry.data.get(CONF_MARKET_ID) or "")
        self.is_netto = self.market_id.startswith("netto_") or bool(
            entry.data.get("is_netto")
        )
        if self.is_netto:
            self.store_display_name = "Netto"
        super().__init__(
            hass, entry, name=f"{self.store_display_name} ({entry.title or 'Market'})"
        )
        self._edeka_client = EdekaAPIClient()
        self._netto_client = NettoAPIClient()

    async def _async_update_data(self) -> dict[str, Any]:
        """Fetch offers from EDEKA or Netto."""
        if not self.market_id:
            return self.data or {"docs": [], "offers": []}
        try:
            if self.is_netto:
                raw = await self.hass.async_add_executor_job(
                    self._netto_client.get_offers, self.market_id
                )
                docs = raw.get("offers", [])
            else:
                raw = await self.hass.async_add_executor_job(
                    self._edeka_client.get_offers, self.market_id
                )
                docs = raw.get("docs", [])
        except Exception as err:
            if is_network_error(err):
                raise UpdateFailedUnreachable(
                    f"{self.store_display_name} unreachable: {err}"
                ) from err
            raise UpdateFailed(
                f"{self.store_display_name} update failed: {err}"
            ) from err

        payload: dict[str, Any] = {
            "docs": docs,
            "is_netto": self.is_netto,
            "national": bool(raw.get("national", False)),
        }
        await self.async_save_cache(payload)
        return payload

    def get_catalog_offers(self) -> list[CatalogOffer]:
        """Return normalized CatalogOffer items for EDEKA or Netto."""
        data = self.data or {}
        raw_items = data.get("docs") or data.get("offers") or data.get("discounts") or []
        provider_id = "netto" if self.is_netto else "edeka"
        offers: list[CatalogOffer] = []
        for item in raw_items:
            if not isinstance(item, dict):
                continue
            title = str(
                item.get("titel") or item.get("title") or item.get("product") or ""
            ).strip()
            if not title:
                continue
            offers.append(
                build_offer(
                    provider=provider_id,
                    entry_id=self.entry.entry_id,
                    market_title=self.market_title,
                    title=title,
                    price_raw=item.get("preis") or item.get("price"),
                    old_price_raw=item.get("old_price") or item.get("uvp"),
                    discount_badge=str(item.get("discount") or ""),
                    base_price=str(
                        item.get("basicPrice")
                        or item.get("base_price")
                        or item.get("beschreibung")
                        or ""
                    ),
                    image_url=str(
                        item.get("bild_app")
                        or item.get("picture_link")
                        or item.get("image_url")
                        or ""
                    ),
                    category=str(
                        item.get("warengruppe") or item.get("category") or ""
                    ),
                    valid_until=str(
                        item.get("gueltig_bis") or item.get("valid_until") or ""
                    ),
                    is_bonus="app" in str(item.get("discount") or "").lower(),
                )
            )
        return offers

    def get_loyalty_card(self) -> LoyaltyCardInfo | None:
        """Return EDEKA / PAYBACK loyalty card info if configured."""
        if not self.card_number:
            return None
        return LoyaltyCardInfo(
            provider="netto" if self.is_netto else "edeka",
            store_name=self.store_display_name,
            entry_id=self.entry.entry_id,
            title=self.market_title,
            card_number=self.card_number,
        )
