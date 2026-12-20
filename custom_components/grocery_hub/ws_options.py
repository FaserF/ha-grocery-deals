"""WebSocket API for live Options Flow and provider management in Grocery Hub."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import CONF_PROVIDER_TYPE, DOMAIN, PROVIDER_HUB, STORE_THEMES


@callback
def async_register_ws_options(hass: HomeAssistant) -> None:
    """Register provider listing & options sync WebSocket commands."""
    websocket_api.async_register_command(hass, ws_list_providers)


@websocket_api.websocket_command(
    {vol.Required("type"): "grocery_hub/providers"}  # type: ignore[dict-item]
)
@callback
def ws_list_providers(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """List all configured Grocery Hub & store provider entries."""
    domain_data = hass.data.get(DOMAIN, {})
    provider_coords = domain_data.get("providers", {})
    entries_out: list[dict[str, Any]] = []
    for entry in hass.config_entries.async_entries(DOMAIN):
        ptype = str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))
        coord = provider_coords.get(entry.entry_id)
        theme = STORE_THEMES.get(ptype, {"name": "Grocery Hub", "primary": "#03a9f4"})
        entries_out.append(
            {
                "entry_id": entry.entry_id,
                "title": entry.title or theme["name"],
                "provider_type": ptype,
                "store_name": theme["name"],
                "primary": theme["primary"],
                "state": str(
                    entry.state.value if hasattr(entry.state, "value") else entry.state
                ),
                "offer_count": len(coord.get_catalog_offers()) if coord else 0,
                "coupon_count": len(coord.get_coupons()) if coord else 0,
                "receipt_count": len(coord.get_receipts()) if coord else 0,
                "has_loyalty_card": bool(coord.get_loyalty_card()) if coord else False,
                "last_success": getattr(coord, "last_success", None) if coord else None,
                "options": dict(entry.options or {}),
            }
        )
    connection.send_result(msg["id"], {"entries": entries_out})
