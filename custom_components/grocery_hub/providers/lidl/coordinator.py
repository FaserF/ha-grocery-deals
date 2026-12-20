"""Lidl & Lidl Plus provider coordinator with ticket caching for Grocery Hub."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import UpdateFailed

from ...models import (
    CatalogOffer,
    CouponInfo,
    LoyaltyCardInfo,
    ReceiptInfo,
    build_offer,
    format_price_eur,
    parse_price_value,
)
from ..base import (
    BaseGroceryProviderCoordinator,
    UpdateFailedUnreachable,
    is_network_error,
)
from .api import LidlAPIClient

_LOGGER = logging.getLogger(__name__)
_MAX_TICKET_DETAIL_FETCHES = 15


class LidlProviderCoordinator(BaseGroceryProviderCoordinator):
    """Fetches Lidl weekly offers, Lidl Plus coupons, loyalty ID, and receipts."""

    provider_key = "lidl"
    store_display_name = "Lidl"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize Lidl coordinator."""
        super().__init__(hass, entry, name=f"Lidl ({entry.title or 'Store'})")
        self.country = str(entry.data.get("country") or "DE").upper()
        self.store_key = str(entry.data.get("store_key") or "")
        self.refresh_token = str(entry.data.get("refresh_token") or "")
        self._client = LidlAPIClient(country=self.country)

    async def _async_update_data(self) -> dict[str, Any]:
        """Fetch weekly offers and optional Lidl Plus coupons & receipts."""
        offers_raw: list[dict[str, Any]] = []
        coupons_raw: list[dict[str, Any]] = []
        cached_tickets: dict[str, dict[str, Any]] = dict(
            (self.data or {}).get("ticket_cache") or {}
        )
        loyalty_id: str | None = self.card_number

        if self.store_key:
            try:
                offers = await self.hass.async_add_executor_job(
                    self._client.get_offers, self.store_key
                )
                offers_raw = [o.model_dump(by_alias=True) for o in offers]
            except Exception as err:
                if is_network_error(err):
                    raise UpdateFailedUnreachable(f"Lidl unreachable: {err}") from err
                raise UpdateFailed(f"Lidl update failed: {err}") from err

        if self.refresh_token:
            try:
                plus_data = await self.hass.async_add_executor_job(
                    self._fetch_lidl_plus_sync, cached_tickets
                )
                coupons_raw = plus_data.get("coupons", [])
                cached_tickets = plus_data.get("ticket_cache", cached_tickets)
                loyalty_id = plus_data.get("loyalty_id") or loyalty_id
            except Exception as err:
                _LOGGER.debug("Lidl Plus sync skipped/failed: %s", err)

        payload: dict[str, Any] = {
            "offers": offers_raw,
            "coupons": coupons_raw,
            "ticket_cache": cached_tickets,
            "loyalty_id": loyalty_id,
        }
        await self.async_save_cache(payload)
        return payload

    def _fetch_lidl_plus_sync(
        self, existing_cache: dict[str, dict[str, Any]]
    ) -> dict[str, Any]:
        """Lazy-import lidl_plus to fetch coupons, loyalty ID, and itemized tickets."""
        from lidlplus import LidlPlusApi  # type: ignore[import-untyped]

        api = LidlPlusApi(self.country, refresh_token=self.refresh_token)
        coupons: list[dict[str, Any]] = []
        ticket_cache = dict(existing_cache)
        loyalty_id: str | None = None
        try:
            loyalty_id = api.loyalty_id()
        except Exception as err:
            _LOGGER.debug("Could not fetch Lidl Plus loyalty_id: %s", err)
        try:
            raw_coupons = api.coupons()
            sections = (
                raw_coupons.get("sections", []) if isinstance(raw_coupons, dict) else []
            )
            for section in sections:
                for c in section.get("coupons", []) or []:
                    if isinstance(c, dict):
                        coupons.append(c)
        except Exception as err:
            _LOGGER.debug("Could not fetch Lidl Plus coupons: %s", err)
        try:
            tickets = api.tickets()
            fetched = 0
            for summary in (tickets or [])[:_MAX_TICKET_DETAIL_FETCHES]:
                if not isinstance(summary, dict):
                    continue
                tid = str(summary.get("id") or "").strip()
                if not tid or tid in ticket_cache:
                    continue
                try:
                    detail = api.ticket(tid)
                    ticket_cache[tid] = detail if isinstance(detail, dict) else summary
                except Exception as err:
                    _LOGGER.debug("Lidl ticket %s detail skipped: %s", tid, err)
                    ticket_cache[tid] = summary
                fetched += 1
                if fetched >= _MAX_TICKET_DETAIL_FETCHES:
                    break
        except Exception as err:
            _LOGGER.debug("Could not fetch Lidl Plus tickets: %s", err)
        return {
            "coupons": coupons,
            "ticket_cache": ticket_cache,
            "loyalty_id": loyalty_id,
        }

    async def async_activate_coupon(self, coupon_id: str) -> bool:
        """Activate a Lidl Plus coupon by ID."""
        if not self.refresh_token or not coupon_id:
            return False

        def _activate() -> bool:
            from lidlplus import LidlPlusApi  # type: ignore[import-untyped]

            api = LidlPlusApi(self.country, refresh_token=self.refresh_token)
            api.activate_coupon(coupon_id)
            return True

        try:
            ok = await self.hass.async_add_executor_job(_activate)
            if ok and isinstance(self.data, dict):
                for c in self.data.get("coupons", []):
                    if str(c.get("id")) == str(coupon_id):
                        c["isActivated"] = True
                self.async_set_updated_data(dict(self.data))
            return ok
        except Exception as err:
            _LOGGER.warning("Failed to activate Lidl coupon %s: %s", coupon_id, err)
            return False

    def get_catalog_offers(self) -> list[CatalogOffer]:
        """Return normalized CatalogOffer items for Lidl."""
        data = self.data or {}
        offers: list[CatalogOffer] = []
        for item in data.get("offers") or data.get("discounts") or []:
            if not isinstance(item, dict):
                continue
            title = str(item.get("title") or item.get("product") or "").strip()
            if not title:
                continue
            pb = item.get("priceBox") or item.get("price_box") or {}
            symbol = str(pb.get("priceSymbol") or "€") if isinstance(pb, dict) else "€"
            price_raw = (
                f"{pb.get('largePartString')} {symbol}"
                if isinstance(pb, dict) and pb.get("largePartString")
                else (
                    pb.get("largePartNumeric")
                    if isinstance(pb, dict)
                    else item.get("price")
                )
            )
            old_raw = (
                f"{pb.get('smallPartString')} {symbol}"
                if isinstance(pb, dict) and pb.get("smallPartString")
                else (pb.get("smallPartNumeric") if isinstance(pb, dict) else None)
            )
            badge = str(pb.get("discountMessage") or "") if isinstance(pb, dict) else ""
            offer_type = str(item.get("offerType") or "")
            is_bonus = "lidlplus" in offer_type.lower() or "plus" in badge.lower()
            offers.append(
                build_offer(
                    provider="lidl",
                    entry_id=self.entry.entry_id,
                    market_title=self.market_title,
                    title=title,
                    brand=str(item.get("brand") or ""),
                    category=str(item.get("category") or ""),
                    price_raw=price_raw,
                    old_price_raw=old_raw,
                    discount_badge=badge,
                    base_price=str(
                        item.get("pricePerUnit") or item.get("packaging") or ""
                    ),
                    image_url=str(
                        item.get("imageUrl") or item.get("picture_link") or ""
                    ),
                    valid_from=str(item.get("startValidityDate") or ""),
                    valid_until=str(
                        item.get("endValidityDate") or item.get("valid_until") or ""
                    ),
                    is_bonus=is_bonus,
                )
            )
        return offers

    def get_loyalty_card(self) -> LoyaltyCardInfo | None:
        """Return Lidl Plus loyalty card metadata if available."""
        lid = (self.data or {}).get("loyalty_id") or self.card_number
        if not lid:
            return None
        return LoyaltyCardInfo(
            provider="lidl",
            store_name="Lidl Plus",
            entry_id=self.entry.entry_id,
            title=self.market_title,
            card_number=str(lid),
        )

    def get_coupons(self) -> list[CouponInfo]:
        """Return normalized Lidl Plus coupons."""
        coupons: list[CouponInfo] = []
        for c in (self.data or {}).get("coupons", []) or []:
            if not isinstance(c, dict) or not c.get("id"):
                continue
            offer_meta = c.get("offer") or {}
            title = str(c.get("title") or offer_meta.get("title") or "Coupon")
            coupons.append(
                CouponInfo(
                    id=str(c["id"]),
                    provider="lidl",
                    store_name="Lidl Plus",
                    entry_id=self.entry.entry_id,
                    title=title,
                    discount=str(c.get("discount") or offer_meta.get("discount") or ""),
                    description=str(c.get("description") or ""),
                    image_url=str(c.get("image") or offer_meta.get("image") or ""),
                    valid_until=str(c.get("endValidityDate") or ""),
                    activated=bool(c.get("isActivated")),
                )
            )
        return coupons

    def get_receipts(self) -> list[ReceiptInfo]:
        """Return normalized Lidl Plus digital receipts with itemized lines."""
        cache = (self.data or {}).get("ticket_cache") or {}
        receipts: list[ReceiptInfo] = []
        for tid, raw in cache.items():
            if not isinstance(raw, dict):
                continue
            total_num = parse_price_value(raw.get("totalAmount") or raw.get("total"))
            raw_items = raw.get("itemsLine") or raw.get("items") or []
            norm_items: list[dict[str, Any]] = []
            for line in raw_items if isinstance(raw_items, list) else []:
                if not isinstance(line, dict):
                    continue
                norm_items.append(
                    {
                        "name": str(
                            line.get("name") or line.get("description") or "Item"
                        ),
                        "quantity": line.get("quantity") or 1,
                        "price": parse_price_value(
                            line.get("originalAmount") or line.get("price")
                        ),
                    }
                )
            receipts.append(
                ReceiptInfo(
                    id=str(tid),
                    provider="lidl",
                    store_name="Lidl",
                    entry_id=self.entry.entry_id,
                    date=str(raw.get("date") or "")[:10],
                    total=total_num,
                    total_display=format_price_eur(total_num),
                    market=str(raw.get("storeName") or self.market_title),
                    item_count=len(norm_items),
                    items=norm_items,
                )
            )
        receipts.sort(key=lambda r: r.date, reverse=True)
        return receipts
