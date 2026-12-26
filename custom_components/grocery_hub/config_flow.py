"""Config flow for unified Grocery Hub (setup, migration import, and reconfigure)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback

from .config_flow_base import BaseConfigFlow
from .const import (
    CONF_AUTO_DETECT_PROVIDERS,
    CONF_CARD_NUMBER,
    CONF_DEFAULT_TODO_ENTITY,
    CONF_MARKET_ID,
    CONF_PRODUCT_FILTERS,
    CONF_PROVIDER_TYPE,
    CONF_SHOW_IN_SIDEBAR,
    CONF_UPDATE_INTERVAL,
    CONF_ZIP_CODE,
    DEFAULT_SHOW_IN_SIDEBAR,
    DEFAULT_UPDATE_INTERVAL,
    DOMAIN,
    MAX_UPDATE_INTERVAL,
    MIN_UPDATE_INTERVAL,
    PROVIDER_ALDI,
    PROVIDER_EDEKA,
    PROVIDER_HUB,
    PROVIDER_LIDL,
    PROVIDER_NORMA,
    PROVIDER_PENNY,
    PROVIDER_REWE,
    STORE_THEMES,
)
from .options_flow import GroceryHubOptionsFlow
from .options_flow import parse_filters as _parse_filters


def _build_provider_schema(
    provider_type: str, defaults: dict[str, Any] | None = None
) -> dict[Any, Any]:
    """Build voluptuous field dict for a supermarket provider setup/reconfigure step."""
    d = defaults or {}
    if provider_type == PROVIDER_REWE:
        return {
            vol.Required(CONF_ZIP_CODE, default=str(d.get(CONF_ZIP_CODE) or "")): str,
            vol.Optional(CONF_MARKET_ID, default=str(d.get(CONF_MARKET_ID) or "")): str,
            vol.Optional(
                CONF_CARD_NUMBER, default=str(d.get(CONF_CARD_NUMBER) or "")
            ): str,
        }
    if provider_type == PROVIDER_EDEKA:
        return {
            vol.Required(CONF_MARKET_ID, default=str(d.get(CONF_MARKET_ID) or "")): str,
            vol.Optional("is_netto", default=bool(d.get("is_netto", False))): bool,
            vol.Optional(
                CONF_CARD_NUMBER, default=str(d.get(CONF_CARD_NUMBER) or "")
            ): str,
        }
    if provider_type == PROVIDER_LIDL:
        return {
            vol.Optional("country", default=str(d.get("country") or "DE")): str,
            vol.Required("store_key", default=str(d.get("store_key") or "")): str,
            vol.Optional(
                "refresh_token", default=str(d.get("refresh_token") or "")
            ): str,
            vol.Optional(
                CONF_CARD_NUMBER, default=str(d.get(CONF_CARD_NUMBER) or "")
            ): str,
        }
    if provider_type == PROVIDER_ALDI:
        return {
            vol.Required("region", default=str(d.get("region") or "sued")): vol.In(
                ["sued", "nord"]
            ),
        }
    if provider_type == PROVIDER_NORMA:
        return {
            vol.Optional(
                CONF_MARKET_ID, default=str(d.get(CONF_MARKET_ID) or "default")
            ): str,
            vol.Optional("username", default=str(d.get("username") or "")): str,
            vol.Optional("password", default=str(d.get("password") or "")): str,
            vol.Optional(
                CONF_CARD_NUMBER, default=str(d.get(CONF_CARD_NUMBER) or "")
            ): str,
        }
    return {
        vol.Optional("rewe_id", default=str(d.get("rewe_id") or "")): str,
    }


def _build_provider_title(provider_type: str, data: dict[str, Any]) -> str:
    """Build a friendly config entry title for a supermarket provider."""
    label = STORE_THEMES.get(provider_type, {}).get("name", provider_type.upper())
    suffix = (
        data.get(CONF_MARKET_ID)
        or data.get("store_key")
        or data.get(CONF_ZIP_CODE)
        or data.get("region")
        or "Default"
    )
    return f"{label} ({suffix})"


def _build_hub_schema(opts: dict[str, Any] | None = None) -> vol.Schema:
    """Build voluptuous schema for the central Grocery Hub setup/reconfigure form."""
    o = opts or {}
    raw_filters = o.get(CONF_PRODUCT_FILTERS, "")
    default_filters = (
        ", ".join(raw_filters) if isinstance(raw_filters, list) else str(raw_filters)
    )
    return vol.Schema(  # type: ignore[arg-type]
        {
            vol.Optional(CONF_PRODUCT_FILTERS, default=default_filters): str,
            vol.Optional(
                CONF_UPDATE_INTERVAL,
                default=int(o.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL)),
            ): vol.All(
                vol.Coerce(int),
                vol.Range(min=MIN_UPDATE_INTERVAL, max=MAX_UPDATE_INTERVAL),
            ),
            vol.Optional(
                CONF_SHOW_IN_SIDEBAR,
                default=bool(o.get(CONF_SHOW_IN_SIDEBAR, DEFAULT_SHOW_IN_SIDEBAR)),
            ): bool,
            vol.Optional(
                CONF_AUTO_DETECT_PROVIDERS,
                default=bool(o.get(CONF_AUTO_DETECT_PROVIDERS, True)),
            ): bool,
            vol.Optional(
                CONF_DEFAULT_TODO_ENTITY,
                default=str(o.get(CONF_DEFAULT_TODO_ENTITY, "")),
            ): str,
        }
    )


class GroceryHubConfigFlow(BaseConfigFlow, domain=DOMAIN):
    """Unified setup menu for Grocery Hub and all 6 supermarket providers."""

    VERSION = 1

    async def async_step_import(
        self, import_data: dict[str, Any]
    ) -> config_entries.ConfigFlowResult:
        """Handle automatic migration import from legacy supermarket integrations."""
        data = dict(import_data.get("data") or {})
        options = dict(import_data.get("options") or {})
        title = str(import_data.get("title") or "Grocery Hub")
        uid = import_data.get("unique_id")
        if uid:
            await self.async_set_unique_id(str(uid))
            self._abort_if_unique_id_configured()
        return self.async_create_entry(title=title, data=data, options=options)

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Present menu to add Central Hub or any supermarket provider."""
        return self.async_show_menu(
            step_id="user",
            menu_options=[
                "hub",
                PROVIDER_REWE,
                PROVIDER_EDEKA,
                PROVIDER_LIDL,
                PROVIDER_ALDI,
                PROVIDER_NORMA,
                PROVIDER_PENNY,
            ],
        )

    async def async_step_hub(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Configure the central Grocery Hub aggregator."""
        await self.async_set_unique_id(f"{DOMAIN}_hub")
        self._abort_if_unique_id_configured()
        if user_input is not None:
            filters = _parse_filters(user_input.get(CONF_PRODUCT_FILTERS, ""))
            return self.async_create_entry(
                title="Grocery Hub",
                data={CONF_PROVIDER_TYPE: PROVIDER_HUB},
                options={
                    CONF_PRODUCT_FILTERS: filters,
                    CONF_UPDATE_INTERVAL: int(
                        user_input.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL)
                    ),
                    CONF_AUTO_DETECT_PROVIDERS: bool(
                        user_input.get(CONF_AUTO_DETECT_PROVIDERS, True)
                    ),
                    CONF_SHOW_IN_SIDEBAR: bool(
                        user_input.get(CONF_SHOW_IN_SIDEBAR, DEFAULT_SHOW_IN_SIDEBAR)
                    ),
                    CONF_DEFAULT_TODO_ENTITY: str(
                        user_input.get(CONF_DEFAULT_TODO_ENTITY, "")
                    ),
                },
            )
        return self.async_show_form(
            step_id="hub",
            data_schema=_build_hub_schema(),
        )

    async def async_step_rewe(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Configure a REWE market."""
        return await self._simple_provider_step(
            PROVIDER_REWE,
            user_input,
            extra_schema=_build_provider_schema(PROVIDER_REWE),
        )

    async def async_step_edeka(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Configure an EDEKA or Netto market."""
        return await self._simple_provider_step(
            PROVIDER_EDEKA,
            user_input,
            extra_schema=_build_provider_schema(PROVIDER_EDEKA),
        )

    async def async_step_lidl(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Configure a Lidl store (optional Lidl Plus token)."""
        return await self._simple_provider_step(
            PROVIDER_LIDL,
            user_input,
            extra_schema=_build_provider_schema(PROVIDER_LIDL),
        )

    async def async_step_aldi(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Configure ALDI Nord or Süd."""
        return await self._simple_provider_step(
            PROVIDER_ALDI,
            user_input,
            extra_schema=_build_provider_schema(PROVIDER_ALDI),
        )

    async def async_step_norma(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Configure a Norma store."""
        return await self._simple_provider_step(
            PROVIDER_NORMA,
            user_input,
            extra_schema=_build_provider_schema(PROVIDER_NORMA),
        )

    async def async_step_penny(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Configure PENNY eBon digital receipts."""
        return await self._simple_provider_step(
            PROVIDER_PENNY,
            user_input,
            extra_schema=_build_provider_schema(PROVIDER_PENNY),
        )

    async def _simple_provider_step(
        self,
        provider_type: str,
        user_input: dict[str, Any] | None,
        *,
        extra_schema: dict[Any, Any],
    ) -> config_entries.ConfigFlowResult:
        """Shared form handler for provider setup steps."""
        if user_input is not None:
            data = dict(user_input)
            data[CONF_PROVIDER_TYPE] = provider_type
            return self.async_create_entry(
                title=_build_provider_title(provider_type, data),
                data=data,
                options={CONF_UPDATE_INTERVAL: DEFAULT_UPDATE_INTERVAL},
            )
        return self.async_show_form(
            step_id=provider_type,
            data_schema=vol.Schema(extra_schema),  # type: ignore[arg-type]
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Reconfigure an existing Grocery Hub or supermarket provider entry."""
        entry = self._get_reconfigure_entry()
        provider_type = str(entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))

        if user_input is not None:
            if provider_type == PROVIDER_HUB:
                new_opts = dict(entry.options or {})
                new_opts.update(
                    {
                        CONF_PRODUCT_FILTERS: _parse_filters(
                            user_input.get(CONF_PRODUCT_FILTERS, "")
                        ),
                        CONF_UPDATE_INTERVAL: int(
                            user_input.get(
                                CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL
                            )
                        ),
                        CONF_SHOW_IN_SIDEBAR: bool(
                            user_input.get(
                                CONF_SHOW_IN_SIDEBAR, DEFAULT_SHOW_IN_SIDEBAR
                            )
                        ),
                        CONF_AUTO_DETECT_PROVIDERS: bool(
                            user_input.get(CONF_AUTO_DETECT_PROVIDERS, True)
                        ),
                        CONF_DEFAULT_TODO_ENTITY: str(
                            user_input.get(CONF_DEFAULT_TODO_ENTITY, "")
                        ),
                    }
                )
                return await self.async_reconfigure_entry({}, options=new_opts)

            updates = dict(user_input)
            updates[CONF_PROVIDER_TYPE] = provider_type
            if provider_type == PROVIDER_NORMA and not updates.get("password"):
                updates["password"] = entry.data.get("password", "")
            merged = {**dict(entry.data), **updates}
            return await self.async_reconfigure_entry(
                updates,
                title=_build_provider_title(provider_type, merged),
            )

        if provider_type == PROVIDER_HUB:
            schema = _build_hub_schema(dict(entry.options or {}))
        else:
            schema = vol.Schema(  # type: ignore[arg-type]
                _build_provider_schema(provider_type, dict(entry.data))
            )
        return self.async_show_form(
            step_id="reconfigure",
            data_schema=schema,
        )

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: config_entries.ConfigEntry,
    ) -> config_entries.OptionsFlow:
        """Return the options flow handler."""
        return GroceryHubOptionsFlow(config_entry)


__all__ = ["GroceryHubConfigFlow", "GroceryHubOptionsFlow", "_parse_filters"]
