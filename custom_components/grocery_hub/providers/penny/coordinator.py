"""PENNY eBon / digital receipts provider coordinator for Grocery Hub."""

from __future__ import annotations

import logging
import time
from typing import Any

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.helpers.update_coordinator import UpdateFailed

from ...models import ReceiptInfo, format_price_eur, parse_price_value
from ..base import (
    BaseGroceryProviderCoordinator,
    UpdateFailedUnreachable,
    is_network_error,
)
from .api import PennyAPIClient, parse_ebon_pdf

_LOGGER = logging.getLogger(__name__)
_PENNY_CLIENT_ID = "penny-de-app"
_PENNY_OIDC_DISCOVERY = (
    "https://sso.penny.de/auth/realms/penny/.well-known/openid-configuration"
)


class PennyProviderCoordinator(BaseGroceryProviderCoordinator):
    """Fetches and parses PENNY eBon PDF digital receipts and spending stats."""

    provider_key = "penny"
    store_display_name = "PENNY"

    def __init__(self, hass: HomeAssistant, entry: config_entries.ConfigEntry) -> None:
        """Initialize PENNY coordinator."""
        super().__init__(hass, entry, name=f"PENNY ({entry.title or 'eBons'})")
        self.rewe_id = str(entry.data.get("rewe_id") or "")
        self.store_key = str(entry.data.get("store_key") or "")
        self._access_token = str(entry.data.get("access_token") or "")
        self._refresh_token = str(entry.data.get("refresh_token") or "")
        self._access_expires = float(entry.data.get("access_token_expires_at") or 0.0)

    def _fetch_sync(self) -> dict[str, Any]:
        """Fetch PENNY store info and optional authenticated eBon receipts."""
        client = PennyAPIClient()
        if not self._access_token and not self._refresh_token:
            return {"receipts": (self.data or {}).get("receipts", [])}
        client.fetch_oidc_discovery(_PENNY_OIDC_DISCOVERY)
        now = time.time()
        if (
            not (self._access_token and self._access_expires > now + 60)
            and self._refresh_token
        ):
            tokens = client.refresh_tokens(self._refresh_token, _PENNY_CLIENT_ID)
            self._access_token = str(tokens.get("access_token") or "")
            self._refresh_token = str(
                tokens.get("refresh_token") or self._refresh_token
            )
            self._access_expires = now + int(tokens.get("expires_in", 300))
        client.set_access_token(self._access_token)
        ebons = client.get_all_ebons(self.rewe_id)
        receipts: list[dict[str, Any]] = []
        for eb in (ebons or [])[:20]:
            if not isinstance(eb, dict) or eb.get("cancelled"):
                continue
            eid = str(eb.get("id") or "")
            rec: dict[str, Any] = {
                "id": eid,
                "date": str(eb.get("timestamp") or ""),
                "total": (eb.get("totalPrice") or 0) / 100,
                "market": str(eb.get("market") or self.market_title),
                "items": [],
            }
            if eid and not receipts:
                try:
                    parsed = parse_ebon_pdf(client.get_ebon_pdf(self.rewe_id, eid))
                    rec.update(parsed)
                except Exception as err:
                    _LOGGER.debug("PENNY PDF parse skipped for %s: %s", eid, err)
            receipts.append(rec)
        return {"receipts": receipts}

    async def _async_update_data(self) -> dict[str, Any]:
        """Refresh PENNY eBon receipts."""
        try:
            payload = await self.hass.async_add_executor_job(self._fetch_sync)
        except Exception as err:
            if self.data:
                return self.data
            if is_network_error(err):
                raise UpdateFailedUnreachable(f"PENNY unreachable: {err}") from err
            raise UpdateFailed(f"PENNY update failed: {err}") from err
        await self.async_save_cache(payload)
        return payload

    def get_receipts(self) -> list[ReceiptInfo]:
        """Return normalized PENNY eBon digital receipts."""
        receipts: list[ReceiptInfo] = []
        for idx, rec in enumerate((self.data or {}).get("receipts") or []):
            if not isinstance(rec, dict):
                continue
            total_num = parse_price_value(rec.get("total"))
            items = rec.get("items") or []
            receipts.append(
                ReceiptInfo(
                    id=str(rec.get("id") or f"penny_{idx}"),
                    provider="penny",
                    store_name="PENNY",
                    entry_id=self.entry.entry_id,
                    date=str(rec.get("date") or ""),
                    total=total_num,
                    total_display=format_price_eur(
                        total_num, str(rec.get("total") or "")
                    ),
                    market=str(rec.get("market") or self.market_title),
                    item_count=len(items)
                    if isinstance(items, list)
                    else int(rec.get("item_count") or 0),
                    items=items if isinstance(items, list) else [],
                )
            )
        return receipts
