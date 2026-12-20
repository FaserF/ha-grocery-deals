"""Central Hub coordinator aggregating all Grocery Hub supermarket providers."""

from __future__ import annotations

import logging
from collections import defaultdict
from datetime import timedelta
from typing import Any

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers import storage
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util

from .const import (
    ALL_PROVIDERS,
    CONF_AUTO_DETECT_PROVIDERS,
    CONF_DEFAULT_VIEW_MODE,
    CONF_ENABLED_PROVIDERS,
    CONF_OFFERS_PER_PAGE,
    CONF_PRODUCT_FILTERS,
    CONF_UPDATE_INTERVAL,
    DEFAULT_OFFERS_PER_PAGE,
    DEFAULT_UPDATE_INTERVAL,
    DEFAULT_VIEW_MODE,
    DOMAIN,
    STORE_THEMES,
)
from .models import CatalogOffer, CouponInfo, LoyaltyCardInfo, ReceiptInfo
from .providers.base import BaseGroceryProviderCoordinator

_LOGGER = logging.getLogger(__name__)


def _group_flyer_pages(
    offers: list[CatalogOffer], per_page: int = 6
) -> dict[str, list[dict[str, Any]]]:
    """Group offers into simulated digital Blätterkatalog pages per store & category."""
    by_store: dict[str, dict[str, list[dict[str, Any]]]] = defaultdict(
        lambda: defaultdict(list)
    )
    for offer in offers:
        by_store[offer.provider][offer.category].append(offer.to_dict())

    pages_by_store: dict[str, list[dict[str, Any]]] = {}
    for store_id, cat_map in by_store.items():
        pages: list[dict[str, Any]] = []
        for cat_name, items in cat_map.items():
            # Sort best discounts first inside each flyer chapter
            items.sort(
                key=lambda x: (
                    -(x.get("discount_percent") or 0),
                    x.get("price") if x.get("price") is not None else 9999.0,
                )
            )
            for start in range(0, len(items), per_page):
                chunk = items[start : start + per_page]
                pages.append(
                    {
                        "page": len(pages) + 1,
                        "store": store_id,
                        "category": cat_name,
                        "items": chunk,
                    }
                )
        pages_by_store[store_id] = pages
    return pages_by_store


class GroceryHubCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    """Aggregates normalized offers, loyalty cards, coupons, and receipts across stores."""

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize central hub coordinator."""
        self.entry = entry
        config = {**entry.data, **entry.options}
        self.product_filters: list[str] = [
            f.strip()
            for f in config.get(CONF_PRODUCT_FILTERS, [])
            if isinstance(f, str) and f.strip()
        ]
        self.auto_detect: bool = bool(config.get(CONF_AUTO_DETECT_PROVIDERS, True))
        self.enabled_providers: list[str] = list(
            config.get(CONF_ENABLED_PROVIDERS, ALL_PROVIDERS)
        )
        self.default_view_mode: str = str(
            config.get(CONF_DEFAULT_VIEW_MODE, DEFAULT_VIEW_MODE)
        )
        self.offers_per_page: int = max(
            4, min(12, int(config.get(CONF_OFFERS_PER_PAGE, DEFAULT_OFFERS_PER_PAGE)))
        )
        self.store: storage.Store[dict[str, Any]] = storage.Store(
            hass, 1, f"{DOMAIN}_hub"
        )
        interval_hours = max(
            1, int(config.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL))
        )
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name="Grocery Hub Coordinator",
            update_interval=timedelta(hours=interval_hours),
        )
        self.data = {
            "filters": {},
            "total_offers": 0,
            "store_count": 0,
        }

    def get_provider_coordinators(self) -> list[BaseGroceryProviderCoordinator]:
        """Return all active provider coordinators registered under DOMAIN."""
        providers_map: dict[str, BaseGroceryProviderCoordinator] = self.hass.data.get(
            DOMAIN, {}
        ).get("providers", {})
        result: list[BaseGroceryProviderCoordinator] = []
        for coord in providers_map.values():
            if (
                not self.auto_detect
                and coord.provider_key not in self.enabled_providers
            ):
                continue
            result.append(coord)
        return result

    def get_all_offers(self) -> list[CatalogOffer]:
        """Collect normalized CatalogOffer items from all active providers."""
        offers: list[CatalogOffer] = []
        for coord in self.get_provider_coordinators():
            try:
                offers.extend(coord.get_catalog_offers())
            except Exception as err:
                _LOGGER.debug(
                    "Failed collecting offers from %s: %s", coord.provider_key, err
                )
        return offers

    def get_all_loyalty_cards(self) -> list[LoyaltyCardInfo]:
        """Collect loyalty card metadata from all active providers."""
        cards: list[LoyaltyCardInfo] = []
        for coord in self.get_provider_coordinators():
            card = coord.get_loyalty_card()
            if card:
                cards.append(card)
        return cards

    def get_all_coupons(self) -> list[CouponInfo]:
        """Collect digital coupons from all active providers."""
        coupons: list[CouponInfo] = []
        for coord in self.get_provider_coordinators():
            coupons.extend(coord.get_coupons())
        return coupons

    def get_all_receipts(self) -> list[ReceiptInfo]:
        """Collect digital receipts (e.g. PENNY eBons) from all active providers."""
        receipts: list[ReceiptInfo] = []
        for coord in self.get_provider_coordinators():
            receipts.extend(coord.get_receipts())
        return receipts

    def get_store_summaries(self, offers: list[CatalogOffer]) -> list[dict[str, Any]]:
        """Build store selector metadata including brand theme colors and counts."""
        counts: dict[str, int] = defaultdict(int)
        valid_until: dict[str, str] = {}
        prospekt_urls: dict[str, str] = {}
        entry_ids: dict[str, str] = {}
        for o in offers:
            counts[o.provider] += 1
            if o.valid_until and o.provider not in valid_until:
                valid_until[o.provider] = o.valid_until
            if o.prospekt_url and o.provider not in prospekt_urls:
                prospekt_urls[o.provider] = o.prospekt_url
            entry_ids.setdefault(o.provider, o.entry_id)

        # Ensure configured providers appear even when offer list is empty
        for coord in self.get_provider_coordinators():
            pk = coord.provider_key
            if pk == "aldi":
                pk = "aldi_nord" if getattr(coord, "is_nord", False) else "aldi_sued"
            elif pk == "edeka" and getattr(coord, "is_netto", False):
                pk = "netto"
            if pk != "penny":
                counts.setdefault(pk, 0)
            entry_ids.setdefault(pk, coord.entry.entry_id)

        stores: list[dict[str, Any]] = []
        for store_id, count in sorted(counts.items()):
            theme = STORE_THEMES.get(store_id, STORE_THEMES["rewe"])
            stores.append(
                {
                    "id": store_id,
                    "name": theme["name"],
                    "primary": theme["primary"],
                    "accent": theme["accent"],
                    "badge_bg": theme["badge_bg"],
                    "badge_fg": theme["badge_fg"],
                    "price_bg": theme["price_bg"],
                    "price_fg": theme["price_fg"],
                    "prospekt_url": prospekt_urls.get(store_id, theme["prospekt_url"]),
                    "valid_until": valid_until.get(store_id, ""),
                    "offer_count": count,
                    "entry_id": entry_ids.get(store_id, ""),
                }
            )
        return stores

    def compare_query(
        self, query: str, offers: list[CatalogOffer] | None = None
    ) -> dict[str, Any]:
        """Find matching offers for a search term sorted by lowest price."""
        source = offers if offers is not None else self.get_all_offers()
        needle = query.strip().lower()
        if not needle:
            return {
                "query": query,
                "match_count": 0,
                "best_price": None,
                "best_store": None,
                "offers": [],
            }
        tokens = [t for t in needle.split() if t]
        matches = [
            o
            for o in source
            if all(tok in f"{o.title} {o.brand} {o.category}".lower() for tok in tokens)
        ]
        matches.sort(
            key=lambda x: (
                x.price if x.price is not None else 9999.0,
                -(x.discount_percent or 0),
            )
        )
        best = next((m for m in matches if m.price is not None), None)
        return {
            "query": query,
            "match_count": len(matches),
            "best_price": best.price if best else None,
            "best_price_display": best.price_display if best else "",
            "best_store": best.store_name if best else None,
            "on_sale": bool(matches),
            "on_sale_stores": sorted({m.store_name for m in matches}),
            "offers": [m.to_dict() for m in matches],
        }

    def build_catalog_payload(self) -> dict[str, Any]:
        """Build full WebSocket catalog payload for the Blätterkatalog Web UI."""
        offers = self.get_all_offers()
        stores = self.get_store_summaries(offers)
        pages_by_store = _group_flyer_pages(offers, per_page=self.offers_per_page)
        watchlist = [self.compare_query(f, offers) for f in self.product_filters]
        return {
            "stores": stores,
            "offers": [o.to_dict() for o in offers],
            "pages_by_store": pages_by_store,
            "watchlist": watchlist,
            "product_filters": list(self.product_filters),
            "default_view_mode": self.default_view_mode,
            "offers_per_page": self.offers_per_page,
            "last_updated": dt_util.now().isoformat(),
        }

    async def async_load_cache(self) -> None:
        """Load cached hub summary from HA storage."""
        try:
            cache = await self.store.async_load()
            if isinstance(cache, dict) and "filters" in cache:
                self.data = cache
        except Exception as err:
            _LOGGER.debug("Could not load hub cache: %s", err)

    async def _async_update_data(self) -> dict[str, Any]:
        """Recompute watchlist filter matches and cache hub summary."""
        offers = self.get_all_offers()
        filters_map: dict[str, dict[str, Any]] = {
            f: self.compare_query(f, offers) for f in self.product_filters
        }
        payload: dict[str, Any] = {
            "filters": filters_map,
            "total_offers": len(offers),
            "store_count": len(self.get_store_summaries(offers)),
            "last_success": dt_util.now().isoformat(),
        }
        try:
            await self.store.async_save(payload)
        except Exception as err:
            _LOGGER.debug("Could not save hub cache: %s", err)
        try:
            from .finance_sync import async_sync_receipts_to_finance_hub

            sync_res = await async_sync_receipts_to_finance_hub(self.hass, self)
            payload["finance_hub_sync"] = sync_res
        except Exception as err:
            _LOGGER.debug("Optional Finance Hub receipt sync skipped: %s", err)
        return payload
