"""Tests for Grocery Hub coordinator aggregation and comparison."""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import pytest
from homeassistant.core import HomeAssistant

from custom_components.grocery_hub.const import (
    CONF_PRODUCT_FILTERS,
    CONF_PROVIDER_TYPE,
    DOMAIN,
    PROVIDER_HUB,
)
from custom_components.grocery_hub.hub_coordinator import GroceryHubCoordinator
from custom_components.grocery_hub.models import build_offer, parse_price_value


def test_parse_price_value() -> None:
    """Test EUR price string parsing."""
    assert parse_price_value("1,49 €") == 1.49
    assert parse_price_value("0.88") == 0.88
    assert parse_price_value("3,99 € / 1 kg") == 3.99
    assert parse_price_value(None) is None
    assert parse_price_value("Knaller") is None


@pytest.mark.asyncio
async def test_hub_coordinator_aggregation(hass: HomeAssistant) -> None:
    """Test in-memory aggregation and cross-store best-price comparison."""
    entry = MagicMock()
    entry.entry_id = "hub_1"
    entry.data = {CONF_PROVIDER_TYPE: PROVIDER_HUB}
    entry.options = {CONF_PRODUCT_FILTERS: ["Monster Energy", "Butter"]}

    with patch("homeassistant.helpers.storage.Store.async_load", return_value=None):
        hub = GroceryHubCoordinator(hass, entry)

    rewe_coord = MagicMock()
    rewe_coord.provider_key = "rewe"
    rewe_coord.get_catalog_offers.return_value = [
        build_offer(
            provider="rewe",
            entry_id="rewe_1",
            market_title="REWE Markt",
            title="Monster Energy Drink 0,5l",
            price_raw="1,19 €",
            old_price_raw="1,69 €",
            category="Getränke",
        ),
        build_offer(
            provider="rewe",
            entry_id="rewe_1",
            market_title="REWE Markt",
            title="Kerrygold Butter 250g",
            price_raw="1,79 €",
            category="Molkerei",
        ),
    ]

    lidl_coord = MagicMock()
    lidl_coord.provider_key = "lidl"
    lidl_coord.get_catalog_offers.return_value = [
        build_offer(
            provider="lidl",
            entry_id="lidl_1",
            market_title="Lidl Filiale",
            title="Monster Energy Dose",
            price_raw="0,88 €",
            category="Aktion",
        )
    ]

    hass.data[DOMAIN] = {"providers": {"rewe_1": rewe_coord, "lidl_1": lidl_coord}}

    with patch("homeassistant.helpers.storage.Store.async_save", return_value=None):
        data = await hub._async_update_data()

    assert data["total_offers"] == 3
    monster = data["filters"]["Monster Energy"]
    assert monster["on_sale"] is True
    assert monster["match_count"] == 2
    assert monster["best_price"] == 0.88
    assert monster["best_store"] == "Lidl"
    assert set(monster["on_sale_stores"]) == {"Lidl", "REWE"}
    assert data["filters"]["Butter"]["on_sale"] is True
