"""Tests for Grocery Hub unified config flow and options flow."""

from __future__ import annotations

import pytest
from homeassistant import config_entries, data_entry_flow
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.grocery_hub.const import (
    CONF_PRODUCT_FILTERS,
    CONF_PROVIDER_TYPE,
    CONF_SHOW_IN_SIDEBAR,
    DOMAIN,
    PROVIDER_ALDI,
    PROVIDER_HUB,
)


@pytest.mark.asyncio
async def test_config_flow_menu(hass: HomeAssistant) -> None:
    """Test user step shows unified provider menu."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] == data_entry_flow.FlowResultType.MENU
    assert "hub" in result["menu_options"]
    assert PROVIDER_ALDI in result["menu_options"]


@pytest.mark.asyncio
async def test_config_flow_hub_setup(hass: HomeAssistant) -> None:
    """Test setting up the central Grocery Hub entry."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"], user_input={"next_step_id": "hub"}
    )
    assert result2["type"] == data_entry_flow.FlowResultType.FORM
    assert result2["step_id"] == "hub"

    result3 = await hass.config_entries.flow.async_configure(
        result2["flow_id"],
        user_input={
            CONF_PRODUCT_FILTERS: "Butter, Milch",
            CONF_SHOW_IN_SIDEBAR: True,
        },
    )
    assert result3["type"] == data_entry_flow.FlowResultType.CREATE_ENTRY
    assert result3["title"] == "Grocery Hub"
    assert result3["data"][CONF_PROVIDER_TYPE] == PROVIDER_HUB
    assert result3["options"][CONF_PRODUCT_FILTERS] == ["Butter", "Milch"]
    assert result3["options"][CONF_SHOW_IN_SIDEBAR] is True


@pytest.mark.asyncio
async def test_options_flow_hub(hass: HomeAssistant) -> None:
    """Test updating Hub watchlist filters via options flow."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={CONF_PROVIDER_TYPE: PROVIDER_HUB},
        options={CONF_PRODUCT_FILTERS: ["Butter"]},
    )
    entry.add_to_hass(hass)

    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] == data_entry_flow.FlowResultType.FORM
    assert result["step_id"] == "init"

    result2 = await hass.config_entries.options.async_configure(
        result["flow_id"],
        user_input={CONF_PRODUCT_FILTERS: "Butter, Kaffee"},
    )
    assert result2["type"] == data_entry_flow.FlowResultType.CREATE_ENTRY
    assert result2["data"][CONF_PRODUCT_FILTERS] == ["Butter", "Kaffee"]


@pytest.mark.asyncio
async def test_reconfigure_flow_hub(hass: HomeAssistant) -> None:
    """Test reconfiguring the central Grocery Hub entry."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={CONF_PROVIDER_TYPE: PROVIDER_HUB},
        options={CONF_PRODUCT_FILTERS: ["Butter"]},
    )
    entry.add_to_hass(hass)

    result = await entry.start_reconfigure_flow(hass)
    assert result["type"] == data_entry_flow.FlowResultType.FORM
    assert result["step_id"] == "reconfigure"

    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        user_input={
            CONF_PRODUCT_FILTERS: "Milch, Hafer",
            CONF_SHOW_IN_SIDEBAR: False,
        },
    )
    assert result2["type"] == data_entry_flow.FlowResultType.ABORT
    assert result2["reason"] == "reconfigure_successful"
    assert entry.options[CONF_PRODUCT_FILTERS] == ["Milch", "Hafer"]
    assert entry.options[CONF_SHOW_IN_SIDEBAR] is False


@pytest.mark.asyncio
async def test_reconfigure_flow_provider(hass: HomeAssistant) -> None:
    """Test reconfiguring a supermarket provider entry."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="REWE (10115)",
        data={CONF_PROVIDER_TYPE: "rewe", "zip_code": "10115", "market_id": ""},
    )
    entry.add_to_hass(hass)

    result = await entry.start_reconfigure_flow(hass)
    assert result["type"] == data_entry_flow.FlowResultType.FORM
    assert result["step_id"] == "reconfigure"

    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        user_input={"zip_code": "80331", "market_id": "424242", "card_number": ""},
    )
    assert result2["type"] == data_entry_flow.FlowResultType.ABORT
    assert result2["reason"] == "reconfigure_successful"
    assert entry.data["zip_code"] == "80331"
    assert entry.data["market_id"] == "424242"
    assert entry.title == "REWE (424242)"
