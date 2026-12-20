"""Tests for Grocery Hub -> Finance Hub receipt sync and Lidl Plus ticket parsing."""

from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock, patch

import pytest

from custom_components.grocery_hub.const import CONF_SYNC_RECEIPTS_FINANCE_HUB
from custom_components.grocery_hub.finance_sync import (
    async_sync_receipts_to_finance_hub,
)
from custom_components.grocery_hub.models import ReceiptInfo


@pytest.mark.asyncio
async def test_sync_receipts_calls_finance_hub_and_deduplicates() -> None:
    """Unsynced receipts are pushed to finance_hub.ingest_receipt once."""
    hass = MagicMock()
    hass.services.has_service.return_value = True
    hass.services.async_call = AsyncMock()

    hub = MagicMock()
    hub.entry.options = {CONF_SYNC_RECEIPTS_FINANCE_HUB: True}
    hub.get_all_receipts.return_value = [
        ReceiptInfo(
            id="t1",
            provider="lidl",
            store_name="Lidl",
            entry_id="e1",
            date="2026-12-18",
            total=19.99,
            total_display="19,99 €",
            market="Lidl Markt",
            item_count=1,
            items=[{"name": "Kaffee", "price": 5.99}],
        ),
        ReceiptInfo(
            id="t0",
            provider="penny",
            store_name="PENNY",
            entry_id="e2",
            date="2026-12-17",
            total=10.00,
            total_display="10,00 €",
        ),
    ]

    with (
        patch(
            "homeassistant.helpers.storage.Store.async_load",
            return_value=["penny:t0"],
        ),
        patch(
            "homeassistant.helpers.storage.Store.async_save",
            new=AsyncMock(),
        ) as mock_save,
    ):
        res = await async_sync_receipts_to_finance_hub(hass, hub)

    assert res == {"available": True, "synced": 1, "skipped": 1, "errors": 0}
    hass.services.async_call.assert_awaited_once()
    call_args = hass.services.async_call.call_args.args
    assert call_args[0] == "finance_hub"
    assert call_args[1] == "ingest_receipt"
    assert call_args[2]["receipt_id"] == "t1"
    mock_save.assert_awaited_once()


@pytest.mark.asyncio
async def test_sync_receipts_respects_opt_out_and_missing_service() -> None:
    """Sync safely skips when finance_hub is absent or user opted out."""
    hass = MagicMock()
    hub = MagicMock()
    hub.entry.options = {CONF_SYNC_RECEIPTS_FINANCE_HUB: False}

    hass.services.has_service.return_value = False
    res_absent = await async_sync_receipts_to_finance_hub(hass, hub)
    assert res_absent["available"] is False
    assert res_absent["synced"] == 0

    hass.services.has_service.return_value = True
    res_off = await async_sync_receipts_to_finance_hub(hass, hub)
    assert res_off == {"available": True, "synced": 0, "skipped": 0, "errors": 0}
