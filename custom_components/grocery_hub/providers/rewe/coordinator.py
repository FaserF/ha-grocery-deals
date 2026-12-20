"""REWE provider coordinator for Grocery Hub with automatic mTLS cert bootstrap."""

from __future__ import annotations

import asyncio
import io
import logging
import os
import random
import zipfile
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

import aiohttp
from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import UpdateFailed
from homeassistant.util import dt as dt_util

from ...const import CONF_MARKET_ID, CONF_ZIP_CODE
from ...models import CatalogOffer, LoyaltyCardInfo, build_offer
from ..base import (
    BaseGroceryProviderCoordinator,
    UpdateFailedUnreachable,
    is_network_error,
)
from .api import ReweAPIClient

_LOGGER = logging.getLogger(__name__)
GROCERY_HUB_ZIP_URL = "https://github.com/FaserF/ha-grocery-deals/releases/latest/download/grocery_hub.zip"
REWE_LATEST_ZIP_URL = (
    "https://github.com/FaserF/ha-rewe/releases/latest/download/rewe.zip"
)
_REWE_FETCH_LOCK: asyncio.Lock | None = None


def _get_rewe_lock() -> asyncio.Lock:
    global _REWE_FETCH_LOCK
    if _REWE_FETCH_LOCK is None:
        _REWE_FETCH_LOCK = asyncio.Lock()
    return _REWE_FETCH_LOCK


def _extract_rewe_category_offers(
    categories: list[dict[str, Any]],
    *,
    entry_id: str,
    market_title: str,
    valid_until: str,
    is_next_week: bool,
) -> list[CatalogOffer]:
    """Flatten REWE GraphQL category offer lists into CatalogOffer items."""
    offers: list[CatalogOffer] = []
    for cat in categories or []:
        if not isinstance(cat, dict):
            continue
        cat_title = str(cat.get("title") or "")
        for item in cat.get("offers") or []:
            if not isinstance(item, dict):
                continue
            title = str(item.get("title") or item.get("product") or "").strip()
            if not title:
                continue
            price_data = item.get("priceData") or {}
            price_raw = (
                price_data.get("price")
                or item.get("price")
                or item.get("discountPrice")
                or ""
            )
            old_price_raw = (
                price_data.get("regularPrice")
                or price_data.get("strikePrice")
                or item.get("regularPrice")
            )
            badge = str(
                price_data.get("discount")
                or item.get("badge")
                or item.get("discountText")
                or ""
            )
            is_bonus = bool(
                item.get("isBonus")
                or "bonus" in cat_title.lower()
                or "bonus" in badge.lower()
            )
            img = (
                item.get("image")
                or item.get("imageUrl")
                or item.get("picture_link")
                or ""
            )
            if isinstance(img, dict):
                img = img.get("src") or img.get("url") or ""
            offers.append(
                build_offer(
                    provider="rewe",
                    entry_id=entry_id,
                    market_title=market_title,
                    title=title,
                    brand=str(item.get("brand") or ""),
                    category=cat_title,
                    price_raw=price_raw,
                    old_price_raw=old_price_raw,
                    discount_badge=badge,
                    base_price=str(
                        item.get("subtitle")
                        or price_data.get("basePrice")
                        or item.get("base_price")
                        or ""
                    ),
                    image_url=str(img),
                    valid_until=valid_until,
                    is_bonus=is_bonus,
                    is_next_week=is_next_week,
                )
            )
    return offers


class ReweProviderCoordinator(BaseGroceryProviderCoordinator):
    """Fetches weekly and next-week offers from REWE Mobile API."""

    provider_key = "rewe"
    store_display_name = "REWE"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize the REWE provider coordinator."""
        super().__init__(hass, entry, name=f"REWE ({entry.title or 'Market'})")
        self.market_id = str(entry.data.get(CONF_MARKET_ID) or "")
        self.zip_code = str(entry.data.get(CONF_ZIP_CODE) or "")
        default_dir = Path(__file__).resolve().parent.parent.parent / "certs"
        self._cert_path = str(
            entry.data.get("cert_path") or (default_dir / "rewe_client.pem")
        )
        self._key_path = str(
            entry.data.get("key_path") or (default_dir / "rewe_client.key")
        )
        self._client: ReweAPIClient | None = None
        self._cookies: dict[str, str] = {}
        self._backoff_until: datetime | None = None
        self._consecutive_failures = 0
        if os.path.exists(self._cert_path) and os.path.exists(self._key_path):
            self._client = ReweAPIClient(self._cert_path, self._key_path)

    async def _async_ensure_certs(self, *, force_refresh: bool = False) -> bool:
        """Locate existing REWE mTLS certs or auto-bootstrap them from latest release."""
        if (
            not force_refresh
            and os.path.exists(self._cert_path)
            and os.path.exists(self._key_path)
        ):
            if self._client is None:
                self._client = ReweAPIClient(
                    self._cert_path, self._key_path, cookies=self._cookies
                )
            return True

        # Reuse legacy custom_components/rewe/certs if present on host (when not refreshing)
        if not force_refresh:
            legacy_dir = (
                Path(__file__).resolve().parent.parent.parent.parent / "rewe" / "certs"
            )
            if (legacy_dir / "client.pem").exists() and (
                legacy_dir / "client.key"
            ).exists():
                self._cert_path = str(legacy_dir / "client.pem")
                self._key_path = str(legacy_dir / "client.key")
                self._client = ReweAPIClient(
                    self._cert_path, self._key_path, cookies=self._cookies
                )
                return True

        payload: bytes | None = None
        session = async_get_clientsession(self.hass)
        for url in (GROCERY_HUB_ZIP_URL, REWE_LATEST_ZIP_URL):
            try:
                async with asyncio.timeout(20):
                    async with session.get(url) as resp:
                        if resp.status == 200:
                            payload = await resp.read()
                            break
                        _LOGGER.debug(
                            "REWE cert download from %s returned HTTP %s",
                            url,
                            resp.status,
                        )
            except (aiohttp.ClientError, TimeoutError, OSError) as err:
                _LOGGER.debug("REWE cert download from %s failed: %s", url, err)

        if payload is None:
            _LOGGER.warning("REWE cert bootstrap failed from all release sources")
            return False

        def _extract(raw: bytes) -> bool:
            target_dir = Path(self._cert_path).parent
            target_dir.mkdir(parents=True, exist_ok=True)
            got_cert = False
            got_key = False
            with zipfile.ZipFile(io.BytesIO(raw)) as zf:
                names = set(zf.namelist())
                for cand in ("certs/rewe_client.pem", "certs/client.pem"):
                    if cand in names:
                        Path(self._cert_path).write_bytes(zf.read(cand))
                        got_cert = True
                        break
                for cand in (
                    "certs/rewe_client.key",
                    "certs/client.key",
                    "certs/private.pem",
                ):
                    if cand in names:
                        Path(self._key_path).write_bytes(zf.read(cand))
                        got_key = True
                        break
            return got_cert and got_key

        try:
            ok = await self.hass.async_add_executor_job(_extract, payload)
        except (zipfile.BadZipFile, OSError) as err:
            _LOGGER.warning("REWE cert extraction failed: %s", err)
            return False
        if ok:
            self._client = ReweAPIClient(
                self._cert_path, self._key_path, cookies=self._cookies
            )
        return ok

    async def _async_resolve_market_id(self) -> str:
        """Auto-resolve a market_id from zip_code when none was provided."""
        if self.market_id or not self.zip_code or self._client is None:
            return self.market_id
        try:
            markets = await self.hass.async_add_executor_job(
                self._client.market_search, self.zip_code
            )
            if markets and isinstance(markets[0], dict):
                resolved = str(
                    markets[0].get("wwIdent")
                    or markets[0].get("id")
                    or markets[0].get("marketId")
                    or ""
                )
                if resolved:
                    self.market_id = resolved
                    _LOGGER.info(
                        "REWE resolved market_id=%s from zip_code=%s",
                        resolved,
                        self.zip_code,
                    )
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("REWE market_search(%s) failed: %s", self.zip_code, err)
        return self.market_id

    async def _async_update_data(self) -> dict[str, Any]:
        """Fetch current and next-week discounts from REWE."""
        now = dt_util.now()
        if self._backoff_until and now < self._backoff_until and self.data:
            return self.data

        if not await self._async_ensure_certs() or self._client is None:
            if self.data:
                return self.data
            raise UpdateFailed("REWE mTLS certificates unavailable")

        if isinstance(self.data, dict) and isinstance(self.data.get("cookies"), dict):
            self._cookies.update(self.data["cookies"])
            self._client.cookies.update(self._cookies)

        async with _get_rewe_lock():
            if not await self._async_resolve_market_id():
                return self.data or {
                    "discounts": [],
                    "categories": [],
                    "next_categories": [],
                }

            # Small anti-ban jitter before mobile API request
            await asyncio.sleep(random.uniform(1.0, 4.0))

            raw: dict[str, Any]
            try:
                raw = await self.hass.async_add_executor_job(
                    self._client.get_discounts, self.market_id
                )
            except Exception as err:
                err_low = str(err).lower()
                is_cert_or_auth = any(
                    tok in err_low
                    for tok in ("ssl", "cert", "tls", "403", "handshake", "pem")
                )
                if is_cert_or_auth and await self._async_ensure_certs(
                    force_refresh=True
                ):
                    try:
                        raw = await self.hass.async_add_executor_job(
                            self._client.get_discounts, self.market_id
                        )
                    except Exception as retry_err:
                        return self._handle_update_error(retry_err)
                else:
                    return self._handle_update_error(err)

        self._consecutive_failures = 0
        self._backoff_until = None
        self._cookies.update(self._client.cookies)

        payload: dict[str, Any] = {
            "categories": raw.get("categories", []),
            "valid_until": str(raw.get("validUntil") or ""),
            "next_categories": raw.get("next_categories", []),
            "next_valid_until": str(raw.get("next_validUntil") or ""),
            "cookies": dict(self._cookies),
        }
        await self.async_save_cache(payload)
        return payload

    def _handle_update_error(self, err: Exception) -> dict[str, Any]:
        """Apply exponential backoff on 403/429 and return cached data or raise."""
        self._consecutive_failures += 1
        err_low = str(err).lower()
        if "403" in err_low or "429" in err_low:
            hours = min(24, self._consecutive_failures * 2)
            self._backoff_until = dt_util.now() + timedelta(hours=hours)
            _LOGGER.warning(
                "REWE rate-limited/blocked (%s); backing off %dh", err, hours
            )
        else:
            minutes = min(240, self._consecutive_failures * 30)
            self._backoff_until = dt_util.now() + timedelta(minutes=minutes)
        if self.data:
            return self.data
        if is_network_error(err):
            raise UpdateFailedUnreachable(f"REWE unreachable: {err}") from err
        raise UpdateFailed(f"REWE update failed: {err}") from err

    def get_catalog_offers(self) -> list[CatalogOffer]:
        """Return normalized CatalogOffer items for REWE."""
        data = self.data or {}
        offers: list[CatalogOffer] = []
        if data.get("categories"):
            offers.extend(
                _extract_rewe_category_offers(
                    data.get("categories", []),
                    entry_id=self.entry.entry_id,
                    market_title=self.market_title,
                    valid_until=str(data.get("valid_until") or ""),
                    is_next_week=False,
                )
            )
        if data.get("next_categories"):
            offers.extend(
                _extract_rewe_category_offers(
                    data.get("next_categories", []),
                    entry_id=self.entry.entry_id,
                    market_title=self.market_title,
                    valid_until=str(data.get("next_valid_until") or ""),
                    is_next_week=True,
                )
            )
        if not offers:
            for item in data.get("discounts") or data.get("offers") or []:
                if isinstance(item, dict) and (
                    item.get("product") or item.get("title")
                ):
                    offers.append(
                        build_offer(
                            provider="rewe",
                            entry_id=self.entry.entry_id,
                            market_title=self.market_title,
                            title=str(item.get("product") or item.get("title") or ""),
                            price_raw=item.get("price") or item.get("discount_price"),
                            old_price_raw=item.get("old_price")
                            or item.get("regular_price"),
                            discount_badge=str(item.get("discount") or ""),
                            base_price=str(
                                item.get("base_price") or item.get("subtitle") or ""
                            ),
                            image_url=str(
                                item.get("picture_link") or item.get("image_url") or ""
                            ),
                            category=str(item.get("category") or ""),
                            valid_until=str(
                                item.get("valid_until") or data.get("valid_until") or ""
                            ),
                            is_bonus=bool(item.get("is_bonus")),
                        )
                    )
        return offers

    def get_loyalty_card(self) -> LoyaltyCardInfo | None:
        """Return REWE Bonus loyalty card info if configured."""
        if not self.card_number:
            return None
        return LoyaltyCardInfo(
            provider="rewe",
            store_name="REWE",
            entry_id=self.entry.entry_id,
            title=self.market_title,
            card_number=self.card_number,
        )
