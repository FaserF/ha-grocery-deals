"""Diagnostics support for Grocery Hub (HA 2026.12+ issue redaction)."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import CONF_PROVIDER_TYPE, DOMAIN, ISSUE_KEYS_TO_REDACT, PROVIDER_HUB

__all__ = ["ISSUE_KEYS_TO_REDACT", "async_get_config_entry_diagnostics"]


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, Any]:
    """Return redacted diagnostics for a Grocery Hub config entry."""
    provider_type = str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))
    domain_data = hass.data.get(DOMAIN, {})
    coord = (
        domain_data.get("hub")
        if provider_type == PROVIDER_HUB
        else domain_data.get("providers", {}).get(entry.entry_id)
    )
    summary: dict[str, Any] = {}
    if coord is not None:
        if provider_type == PROVIDER_HUB:
            offers = coord.get_all_offers()
            summary = {
                "total_offers": len(offers),
                "stores": len(coord.get_store_summaries(offers)),
                "product_filters": coord.product_filters,
            }
        else:
            summary = {
                "offers_count": len(coord.get_catalog_offers()),
                "coupons_count": len(coord.get_coupons()),
                "receipts_count": len(coord.get_receipts()),
                "has_loyalty_card": coord.get_loyalty_card() is not None,
            }

    return {
        "entry": {
            "entry_id": entry.entry_id,
            "title": entry.title,
            "provider_type": provider_type,
            "data": async_redact_data(dict(entry.data), ISSUE_KEYS_TO_REDACT),
            "options": async_redact_data(dict(entry.options), ISSUE_KEYS_TO_REDACT),
        },
        "summary": summary,
    }
