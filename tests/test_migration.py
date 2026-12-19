"""Tests for automatic legacy domain migration into Grocery Hub."""

from __future__ import annotations

import pytest
from homeassistant.config_entries import ConfigEntryDisabler
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.grocery_hub.const import DOMAIN
from custom_components.grocery_hub.migration import async_migrate_legacy_entries


@pytest.mark.asyncio
async def test_migrate_legacy_entries(hass: HomeAssistant) -> None:
    """Verify active legacy entries are migrated and disabled cleanly."""
    rewe_entry = MockConfigEntry(
        domain="rewe",
        title="REWE Test",
        data={"market_id": "12345", "zip_code": "80331"},
    )
    rewe_entry.add_to_hass(hass)

    penny_entry = MockConfigEntry(
        domain="penny",
        title="PENNY Test",
        data={"rewe_id": "p99"},
    )
    penny_entry.add_to_hass(hass)

    count = await async_migrate_legacy_entries(hass)
    assert count == 2
    assert rewe_entry.disabled_by == ConfigEntryDisabler.USER
    assert penny_entry.disabled_by == ConfigEntryDisabler.USER

    # Idempotent second run
    assert await async_migrate_legacy_entries(hass) == 0
    assert hass.data[DOMAIN]["_legacy_entries_migrated"] is True
