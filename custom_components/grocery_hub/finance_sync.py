"""Automatic Grocery Hub -> Finance Hub receipt synchronization bridge."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import storage

from .const import CONF_SYNC_RECEIPTS_FINANCE_HUB, DOMAIN
from .hub_coordinator import GroceryHubCoordinator

_LOGGER = logging.getLogger(__name__)
FINANCE_HUB_DOMAIN = "finance_hub"
FINANCE_HUB_INGEST_SERVICE = "ingest_receipt"
_SYNCED_STORE_KEY = f"{DOMAIN}_synced_receipts"


def is_finance_hub_available(hass: HomeAssistant) -> bool:
    """Return True if finance_hub.ingest_receipt service is currently registered."""
    return bool(
        hass.services.has_service(FINANCE_HUB_DOMAIN, FINANCE_HUB_INGEST_SERVICE)
    )


async def async_load_synced_receipt_ids(hass: HomeAssistant) -> set[str]:
    """Load persisted set of composite receipt keys already synced to Finance Hub."""
    store: storage.Store[list[str]] = storage.Store(hass, 1, _SYNCED_STORE_KEY)
    loaded = await store.async_load()
    if isinstance(loaded, list):
        return {str(x) for x in loaded if x}
    return set()


async def async_sync_receipts_to_finance_hub(
    hass: HomeAssistant,
    hub: GroceryHubCoordinator,
    *,
    force: bool = False,
) -> dict[str, Any]:
    """Push unsynced supermarket receipts (Lidl Plus & PENNY eBons) to Finance Hub."""
    if not is_finance_hub_available(hass):
        return {"available": False, "synced": 0, "skipped": 0, "errors": 0}

    enabled = bool(hub.entry.options.get(CONF_SYNC_RECEIPTS_FINANCE_HUB, True))
    if not force and not enabled:
        return {"available": True, "synced": 0, "skipped": 0, "errors": 0}

    store: storage.Store[list[str]] = storage.Store(hass, 1, _SYNCED_STORE_KEY)
    synced_ids = await async_load_synced_receipt_ids(hass)
    receipts = hub.get_all_receipts()
    synced_count = 0
    skipped_count = 0
    error_count = 0

    for rec in receipts:
        composite = f"{rec.provider}:{rec.id}"
        if not force and composite in synced_ids:
            skipped_count += 1
            continue
        if rec.total is None or rec.total == 0:
            skipped_count += 1
            continue
        payload: dict[str, Any] = {
            "receipt_id": rec.id,
            "provider": rec.provider,
            "store_name": rec.store_name,
            "market": rec.market or rec.store_name,
            "date": rec.date,
            "total": float(rec.total),
            "currency": "EUR",
            "payment_method": "card",
            "items": rec.items,
        }
        try:
            await hass.services.async_call(
                FINANCE_HUB_DOMAIN,
                FINANCE_HUB_INGEST_SERVICE,
                payload,
                blocking=True,
            )
            synced_ids.add(composite)
            synced_count += 1
        except Exception as err:
            error_count += 1
            _LOGGER.debug("Finance Hub sync failed for %s: %s", composite, err)

    if synced_count > 0:
        try:
            await store.async_save(sorted(synced_ids))
        except Exception as err:
            _LOGGER.debug("Could not persist synced receipt IDs: %s", err)

    return {
        "available": True,
        "synced": synced_count,
        "skipped": skipped_count,
        "errors": error_count,
    }
