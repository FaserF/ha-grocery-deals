"""WebSocket API powering the Grocery Hub Blätterkatalog Web UI."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er

from .const import (
    CONF_DEFAULT_TODO_ENTITY,
    CONF_PRODUCT_FILTERS,
    DOMAIN,
    PROVIDER_HUB,
)
from .hub_coordinator import GroceryHubCoordinator

_LOGGER = logging.getLogger(__name__)


def _get_hub(hass: HomeAssistant) -> GroceryHubCoordinator | None:
    return hass.data.get(DOMAIN, {}).get("hub")


@callback
def async_register_ws_commands(hass: HomeAssistant) -> None:
    """Register all Grocery Hub WebSocket commands."""
    websocket_api.async_register_command(hass, ws_catalog)
    websocket_api.async_register_command(hass, ws_compare)
    websocket_api.async_register_command(hass, ws_loyalty)
    websocket_api.async_register_command(hass, ws_activate_coupon)
    websocket_api.async_register_command(hass, ws_add_to_todo)
    websocket_api.async_register_command(hass, ws_toggle_watchlist)
    websocket_api.async_register_command(hass, ws_refresh)
    websocket_api.async_register_command(hass, ws_sync_receipts)


@websocket_api.websocket_command(
    {  # type: ignore[arg-type]
        vol.Required("type"): "grocery_hub/catalog",  # type: ignore[dict-item]
        vol.Optional("provider"): str,  # type: ignore[dict-item]
        vol.Optional("search"): str,  # type: ignore[dict-item]
        vol.Optional("only_bonus", default=False): bool,  # type: ignore[dict-item]
        vol.Optional("week", default="all"): str,  # type: ignore[dict-item]
    }
)
@callback
def ws_catalog(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return full normalized catalog, store themes, flyer pages, and watchlist."""
    hub = _get_hub(hass)
    if hub is None:
        connection.send_result(
            msg["id"],
            {
                "stores": [],
                "offers": [],
                "pages_by_store": {},
                "watchlist": [],
                "product_filters": [],
                "default_todo_entity": "",
                "todo_entities": [],
            },
        )
        return

    payload = hub.build_catalog_payload()
    provider_filter = str(msg.get("provider") or "").strip().lower()
    search = str(msg.get("search") or "").strip().lower()
    only_bonus = bool(msg.get("only_bonus", False))
    week = str(msg.get("week") or "all").lower()

    if provider_filter or search or only_bonus or week != "all":
        filtered = []
        for offer in payload["offers"]:
            if provider_filter and offer["provider"] != provider_filter:
                continue
            if only_bonus and not offer.get("is_bonus"):
                continue
            if week == "current" and offer.get("is_next_week"):
                continue
            if week == "next" and not offer.get("is_next_week"):
                continue
            if search:
                hay = f"{offer['title']} {offer.get('brand', '')} {offer.get('category', '')}".lower()
                if not all(tok in hay for tok in search.split()):
                    continue
            filtered.append(offer)
        payload["offers"] = filtered

    todo_entities = [
        {
            "entity_id": s.entity_id,
            "name": s.attributes.get("friendly_name", s.entity_id),
        }
        for s in hass.states.async_all("todo")
    ]
    payload["todo_entities"] = todo_entities
    payload["default_todo_entity"] = str(
        hub.entry.options.get(CONF_DEFAULT_TODO_ENTITY, "")
    )
    connection.send_result(msg["id"], payload)


@websocket_api.websocket_command(
    {  # type: ignore[arg-type]
        vol.Required("type"): "grocery_hub/compare",  # type: ignore[dict-item]
        vol.Required("query"): str,  # type: ignore[dict-item]
    }
)
@callback
def ws_compare(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Compare prices across all connected stores for a query string."""
    hub = _get_hub(hass)
    if hub is None:
        connection.send_result(msg["id"], {"query": msg["query"], "offers": []})
        return
    connection.send_result(msg["id"], hub.compare_query(msg["query"]))


@websocket_api.websocket_command(
    {vol.Required("type"): "grocery_hub/loyalty"}  # type: ignore[dict-item]
)
@websocket_api.async_response
async def ws_loyalty(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return loyalty cards (with HA image_proxy URLs), coupons, and eBons."""
    hub = _get_hub(hass)
    if hub is None:
        connection.send_result(msg["id"], {"cards": [], "coupons": [], "receipts": []})
        return

    ent_reg = er.async_get(hass)
    cards = []
    for card in hub.get_all_loyalty_cards():
        c_dict = card.to_dict()
        unique_id = f"{DOMAIN}_{card.entry_id}_loyalty_qr"
        entity_id = ent_reg.async_get_entity_id("image", DOMAIN, unique_id)
        if entity_id:
            state = hass.states.get(entity_id)
            token = state.attributes.get("access_token") if state else None
            c_dict["entity_id"] = entity_id
            if token:
                c_dict["image_url"] = f"/api/image_proxy/{entity_id}?token={token}"
        cards.append(c_dict)

    from .finance_sync import (
        async_load_synced_receipt_ids,
        is_finance_hub_available,
    )

    connection.send_result(
        msg["id"],
        {
            "cards": cards,
            "coupons": [c.to_dict() for c in hub.get_all_coupons()],
            "receipts": [r.to_dict() for r in hub.get_all_receipts()],
            "finance_hub_available": is_finance_hub_available(hass),
            "synced_receipt_ids": sorted(await async_load_synced_receipt_ids(hass)),
        },
    )


@websocket_api.websocket_command(
    {  # type: ignore[arg-type]
        vol.Required("type"): "grocery_hub/activate_coupon",  # type: ignore[dict-item]
        vol.Required("coupon_id"): str,  # type: ignore[dict-item]
        vol.Optional("entry_id"): str,  # type: ignore[dict-item]
    }
)
@websocket_api.async_response
async def ws_activate_coupon(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Activate a digital loyalty coupon (e.g. Lidl Plus)."""
    providers = hass.data.get(DOMAIN, {}).get("providers", {})
    target_id = msg.get("entry_id")
    ok = False
    if target_id and target_id in providers:
        ok = await providers[target_id].async_activate_coupon(msg["coupon_id"])
    else:
        for coord in providers.values():
            if await coord.async_activate_coupon(msg["coupon_id"]):
                ok = True
                break
    connection.send_result(msg["id"], {"ok": ok, "coupon_id": msg["coupon_id"]})


@websocket_api.websocket_command(
    {  # type: ignore[arg-type]
        vol.Required("type"): "grocery_hub/add_to_todo",  # type: ignore[dict-item]
        vol.Required("entity_id"): str,  # type: ignore[dict-item]
        vol.Required("item"): str,  # type: ignore[dict-item]
    }
)
@websocket_api.async_response
async def ws_add_to_todo(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add a catalog offer directly to a Home Assistant To-Do / Shopping List."""
    entity_id = str(msg["entity_id"]).strip()
    item = str(msg["item"]).strip()
    if not entity_id.startswith("todo.") or not item:
        connection.send_error(
            msg["id"], "invalid_input", "Valid todo entity and item required"
        )
        return
    try:
        await hass.services.async_call(
            "todo",
            "add_item",
            {"entity_id": entity_id, "item": item},
            blocking=True,
        )
        connection.send_result(
            msg["id"], {"ok": True, "entity_id": entity_id, "item": item}
        )
    except Exception as err:
        connection.send_error(msg["id"], "service_failed", str(err))


@websocket_api.websocket_command(
    {  # type: ignore[arg-type]
        vol.Required("type"): "grocery_hub/toggle_watchlist",  # type: ignore[dict-item]
        vol.Required("keyword"): str,  # type: ignore[dict-item]
    }
)
@websocket_api.async_response
async def ws_toggle_watchlist(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add or remove a keyword from the Hub watchlist filters."""
    hub = _get_hub(hass)
    if hub is None:
        connection.send_error(msg["id"], "not_found", "Grocery Hub not configured")
        return
    kw = str(msg["keyword"]).strip()
    if not kw:
        connection.send_error(msg["id"], "invalid_input", "Keyword required")
        return
    opts = dict(hub.entry.options or {})
    filters = list(opts.get(CONF_PRODUCT_FILTERS, []))
    low = kw.lower()
    existing = next((f for f in filters if f.lower() == low), None)
    if existing:
        filters.remove(existing)
        added = False
    else:
        filters.append(kw)
        added = True
    opts[CONF_PRODUCT_FILTERS] = filters
    hass.config_entries.async_update_entry(hub.entry, options=opts)
    hub.product_filters = list(filters)
    await hub.async_request_refresh()
    connection.send_result(
        msg["id"],
        {"ok": True, "keyword": kw, "added": added, "product_filters": filters},
    )


@websocket_api.websocket_command(
    {  # type: ignore[arg-type]
        vol.Required("type"): "grocery_hub/refresh",  # type: ignore[dict-item]
        vol.Optional("entry_id"): str,  # type: ignore[dict-item]
    }
)
@websocket_api.async_response
async def ws_refresh(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Trigger immediate refresh for one provider or all providers + Hub."""
    domain_data = hass.data.get(DOMAIN, {})
    target_id = msg.get("entry_id")
    providers = domain_data.get("providers", {})
    if target_id and target_id in providers:
        await providers[target_id].async_request_refresh()
    else:
        for coord in providers.values():
            await coord.async_request_refresh()
    hub = _get_hub(hass)
    if hub:
        await hub.async_request_refresh()
    connection.send_result(msg["id"], {"ok": True, "scope": target_id or PROVIDER_HUB})


@websocket_api.websocket_command(
    {  # type: ignore[arg-type]
        vol.Required("type"): "grocery_hub/sync_receipts",  # type: ignore[dict-item]
        vol.Optional("force", default=False): bool,  # type: ignore[dict-item]
    }
)
@websocket_api.async_response
async def ws_sync_receipts(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Manually push supermarket receipts to Finance Hub."""
    from .finance_sync import async_sync_receipts_to_finance_hub

    hub = _get_hub(hass)
    if hub is None:
        connection.send_error(msg["id"], "not_found", "Grocery Hub not configured")
        return
    res = await async_sync_receipts_to_finance_hub(
        hass, hub, force=bool(msg.get("force", False))
    )
    connection.send_result(msg["id"], res)
