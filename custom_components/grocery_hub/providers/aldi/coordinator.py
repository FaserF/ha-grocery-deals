"""ALDI Nord & Süd provider coordinator for Grocery Hub."""

from __future__ import annotations

import logging
from typing import Any

import aiohttp
from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import UpdateFailed

from ...models import CatalogOffer, build_offer
from ..base import (
    BaseGroceryProviderCoordinator,
    UpdateFailedUnreachable,
    is_network_error,
)
from .sued_fetcher import fetch_sued_data

_LOGGER = logging.getLogger(__name__)
_ALDI_NORD_URL = "https://www.aldi-nord.de/prospekte/aldi-aktuell.html"


class AldiProviderCoordinator(BaseGroceryProviderCoordinator):
    """Fetches weekly flyers & structured offers for ALDI Süd / ALDI Nord."""

    provider_key = "aldi"
    store_display_name = "ALDI"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize ALDI coordinator."""
        self.region = str(entry.data.get("region") or "sued").lower()
        self.is_nord = "nord" in self.region
        self.store_display_name = "ALDI Nord" if self.is_nord else "ALDI Süd"
        super().__init__(
            hass, entry, name=f"{self.store_display_name} ({entry.title or 'Flyer'})"
        )

    async def _async_update_data(self) -> dict[str, Any]:
        """Refresh ALDI Süd or Nord weekly flyer offers."""
        session = async_get_clientsession(self.hass)
        try:
            if not self.is_nord:
                payload = await fetch_sued_data(session)
            else:
                async with session.get(
                    _ALDI_NORD_URL, timeout=aiohttp.ClientTimeout(total=20)
                ) as resp:
                    resp.raise_for_status()
                    _ = await resp.text()
                payload = dict(self.data or {})
                payload.setdefault("discounts", [])
                payload["prospekt_url"] = _ALDI_NORD_URL
                payload["is_nord"] = True
        except Exception as err:
            if self.data:
                _LOGGER.debug("ALDI refresh fell back to cache: %s", err)
                return self.data
            if is_network_error(err):
                raise UpdateFailedUnreachable(
                    f"{self.store_display_name} unreachable: {err}"
                ) from err
            raise UpdateFailed(
                f"{self.store_display_name} update failed: {err}"
            ) from err

        await self.async_save_cache(payload)
        return payload

    def get_catalog_offers(self) -> list[CatalogOffer]:
        """Return normalized CatalogOffer items for ALDI Süd or Nord."""
        data = self.data or {}
        provider_id = "aldi_nord" if self.is_nord else "aldi_sued"
        offers: list[CatalogOffer] = []
        for item in data.get("discounts") or data.get("offers") or []:
            if not isinstance(item, dict):
                continue
            title = str(
                item.get("product") or item.get("title") or item.get("name") or ""
            ).strip()
            if not title:
                continue
            offers.append(
                build_offer(
                    provider=provider_id,
                    entry_id=self.entry.entry_id,
                    market_title=self.market_title,
                    title=title,
                    brand=str(item.get("brand") or ""),
                    category=str(item.get("category") or ""),
                    price_raw=item.get("price") or item.get("discount_price"),
                    old_price_raw=item.get("old_price") or item.get("uvp"),
                    discount_badge=str(item.get("discount") or item.get("badge") or ""),
                    base_price=str(
                        item.get("base_price") or item.get("subtitle") or ""
                    ),
                    image_url=str(
                        item.get("picture_link") or item.get("image_url") or ""
                    ),
                    valid_until=str(
                        item.get("valid_until") or data.get("valid_until") or ""
                    ),
                    prospekt_url=str(data.get("prospekt_url") or ""),
                )
            )
        return offers
