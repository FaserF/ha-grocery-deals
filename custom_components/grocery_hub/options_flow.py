"""Options flow for unified Grocery Hub and individual supermarket providers."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant import config_entries

from .config_flow_base import BaseOptionsFlow
from .const import (
    ALL_PROVIDERS,
    CONF_AUTO_ACTIVATE_COUPONS,
    CONF_AUTO_DETECT_PROVIDERS,
    CONF_CARD_NUMBER,
    CONF_DEFAULT_TODO_ENTITY,
    CONF_DEFAULT_VIEW_MODE,
    CONF_ENABLED_PROVIDERS,
    CONF_LEGACY_CLEANUP_MODE,
    CONF_OFFERS_PER_PAGE,
    CONF_PRODUCT_FILTERS,
    CONF_PROVIDER_TYPE,
    CONF_REMOVE_LEGACY_MARKETPLACE_REPOS,
    CONF_SHOW_IN_SIDEBAR,
    CONF_SYNC_RECEIPTS_FINANCE_HUB,
    CONF_UPDATE_INTERVAL,
    DEFAULT_LEGACY_CLEANUP_MODE,
    DEFAULT_OFFERS_PER_PAGE,
    DEFAULT_SHOW_IN_SIDEBAR,
    DEFAULT_UPDATE_INTERVAL,
    DEFAULT_VIEW_MODE,
    MAX_UPDATE_INTERVAL,
    MIN_UPDATE_INTERVAL,
    PROVIDER_ALDI,
    PROVIDER_EDEKA,
    PROVIDER_HUB,
    PROVIDER_LIDL,
    PROVIDER_NORMA,
    PROVIDER_REWE,
)


def parse_filters(raw: Any) -> list[str]:
    """Parse comma-separated or list-valued watchlist keywords."""
    if isinstance(raw, list):
        return [str(x).strip() for x in raw if str(x).strip()]
    if isinstance(raw, str):
        return [x.strip() for x in raw.split(",") if x.strip()]
    return []


class GroceryHubOptionsFlow(BaseOptionsFlow):
    """Options flow for both the central Hub and individual store providers."""

    def __init__(self, entry: config_entries.ConfigEntry) -> None:
        """Initialize options flow."""
        super().__init__(entry)

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        """Manage Hub or provider options."""
        provider_type = str(self._entry.data.get(CONF_PROVIDER_TYPE, PROVIDER_HUB))
        opts = dict(self._entry.options or {})

        if user_input is not None:
            new_opts = dict(opts)
            if provider_type == PROVIDER_HUB:
                new_opts[CONF_PRODUCT_FILTERS] = parse_filters(
                    user_input.get(CONF_PRODUCT_FILTERS, "")
                )
                new_opts[CONF_UPDATE_INTERVAL] = int(
                    user_input.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL)
                )
                new_opts[CONF_SHOW_IN_SIDEBAR] = bool(
                    user_input.get(CONF_SHOW_IN_SIDEBAR, DEFAULT_SHOW_IN_SIDEBAR)
                )
                new_opts[CONF_AUTO_DETECT_PROVIDERS] = bool(
                    user_input.get(CONF_AUTO_DETECT_PROVIDERS, True)
                )
                new_opts[CONF_DEFAULT_TODO_ENTITY] = str(
                    user_input.get(CONF_DEFAULT_TODO_ENTITY, "")
                )
                new_opts[CONF_SYNC_RECEIPTS_FINANCE_HUB] = bool(
                    user_input.get(CONF_SYNC_RECEIPTS_FINANCE_HUB, True)
                )
                new_opts[CONF_LEGACY_CLEANUP_MODE] = str(
                    user_input.get(
                        CONF_LEGACY_CLEANUP_MODE, DEFAULT_LEGACY_CLEANUP_MODE
                    )
                )
                new_opts[CONF_REMOVE_LEGACY_MARKETPLACE_REPOS] = bool(
                    user_input.get(CONF_REMOVE_LEGACY_MARKETPLACE_REPOS, False)
                )
                new_opts[CONF_DEFAULT_VIEW_MODE] = str(
                    user_input.get(CONF_DEFAULT_VIEW_MODE, DEFAULT_VIEW_MODE)
                )
                new_opts[CONF_OFFERS_PER_PAGE] = int(
                    user_input.get(CONF_OFFERS_PER_PAGE, DEFAULT_OFFERS_PER_PAGE)
                )
                if CONF_ENABLED_PROVIDERS in user_input:
                    new_opts[CONF_ENABLED_PROVIDERS] = list(
                        user_input[CONF_ENABLED_PROVIDERS]
                    )
                else:
                    new_opts.setdefault(CONF_ENABLED_PROVIDERS, list(ALL_PROVIDERS))
            else:
                new_opts[CONF_UPDATE_INTERVAL] = int(
                    user_input.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL)
                )
                if CONF_CARD_NUMBER in user_input:
                    new_opts[CONF_CARD_NUMBER] = str(
                        user_input[CONF_CARD_NUMBER]
                    ).strip()
                if CONF_PRODUCT_FILTERS in user_input:
                    new_opts[CONF_PRODUCT_FILTERS] = parse_filters(
                        user_input[CONF_PRODUCT_FILTERS]
                    )
                if CONF_AUTO_ACTIVATE_COUPONS in user_input:
                    new_opts[CONF_AUTO_ACTIVATE_COUPONS] = bool(
                        user_input[CONF_AUTO_ACTIVATE_COUPONS]
                    )
                if "skip_special_coupons" in user_input:
                    new_opts["skip_special_coupons"] = bool(
                        user_input["skip_special_coupons"]
                    )
                if "username" in user_input:
                    new_opts["username"] = str(user_input["username"]).strip()
                if "password" in user_input and user_input["password"]:
                    new_opts["password"] = str(user_input["password"])
                if "user_token" in user_input:
                    new_opts["user_token"] = str(user_input["user_token"]).strip()
            return self.async_create_entry(title="", data=new_opts)

        if provider_type == PROVIDER_HUB:
            current_filters = ", ".join(opts.get(CONF_PRODUCT_FILTERS, []))
            schema = vol.Schema(
                {
                    vol.Optional(CONF_PRODUCT_FILTERS, default=current_filters): str,
                    vol.Optional(
                        CONF_UPDATE_INTERVAL,
                        default=opts.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL),
                    ): vol.All(
                        vol.Coerce(int),
                        vol.Range(min=MIN_UPDATE_INTERVAL, max=MAX_UPDATE_INTERVAL),
                    ),
                    vol.Optional(
                        CONF_SHOW_IN_SIDEBAR,
                        default=opts.get(CONF_SHOW_IN_SIDEBAR, DEFAULT_SHOW_IN_SIDEBAR),
                    ): bool,
                    vol.Optional(
                        CONF_AUTO_DETECT_PROVIDERS,
                        default=opts.get(CONF_AUTO_DETECT_PROVIDERS, True),
                    ): bool,
                    vol.Optional(
                        CONF_DEFAULT_TODO_ENTITY,
                        default=opts.get(CONF_DEFAULT_TODO_ENTITY, ""),
                    ): str,
                    vol.Optional(
                        CONF_SYNC_RECEIPTS_FINANCE_HUB,
                        default=opts.get(CONF_SYNC_RECEIPTS_FINANCE_HUB, True),
                    ): bool,
                    vol.Optional(
                        CONF_DEFAULT_VIEW_MODE,
                        default=opts.get(CONF_DEFAULT_VIEW_MODE, DEFAULT_VIEW_MODE),
                    ): vol.In(["flipbook", "grid"]),
                    vol.Optional(
                        CONF_OFFERS_PER_PAGE,
                        default=opts.get(CONF_OFFERS_PER_PAGE, DEFAULT_OFFERS_PER_PAGE),
                    ): vol.All(vol.Coerce(int), vol.Range(min=4, max=12)),
                    vol.Optional(
                        CONF_LEGACY_CLEANUP_MODE,
                        default=opts.get(
                            CONF_LEGACY_CLEANUP_MODE, DEFAULT_LEGACY_CLEANUP_MODE
                        ),
                    ): vol.In(["remove", "disable", "keep"]),
                    vol.Optional(
                        CONF_REMOVE_LEGACY_MARKETPLACE_REPOS,
                        default=opts.get(CONF_REMOVE_LEGACY_MARKETPLACE_REPOS, False),
                    ): bool,
                }
            )
        else:
            fields: dict[Any, Any] = {
                vol.Optional(
                    CONF_UPDATE_INTERVAL,
                    default=opts.get(CONF_UPDATE_INTERVAL, DEFAULT_UPDATE_INTERVAL),
                ): vol.All(
                    vol.Coerce(int),
                    vol.Range(min=MIN_UPDATE_INTERVAL, max=MAX_UPDATE_INTERVAL),
                ),
            }
            if provider_type in (
                PROVIDER_REWE,
                PROVIDER_EDEKA,
                PROVIDER_LIDL,
                PROVIDER_NORMA,
            ):
                fields[
                    vol.Optional(
                        CONF_CARD_NUMBER,
                        default=str(
                            opts.get(CONF_CARD_NUMBER)
                            or self._entry.data.get(CONF_CARD_NUMBER)
                            or ""
                        ),
                    )
                ] = str
            if provider_type in (
                PROVIDER_REWE,
                PROVIDER_EDEKA,
                PROVIDER_ALDI,
                PROVIDER_NORMA,
            ):
                fields[
                    vol.Optional(
                        CONF_PRODUCT_FILTERS,
                        default=", ".join(opts.get(CONF_PRODUCT_FILTERS, [])),
                    )
                ] = str
            if provider_type in (
                PROVIDER_REWE,
                PROVIDER_EDEKA,
                PROVIDER_LIDL,
                PROVIDER_NORMA,
            ):
                fields[
                    vol.Optional(
                        CONF_AUTO_ACTIVATE_COUPONS,
                        default=bool(opts.get(CONF_AUTO_ACTIVATE_COUPONS, False)),
                    )
                ] = bool
            if provider_type == PROVIDER_LIDL:
                fields[
                    vol.Optional(
                        "skip_special_coupons",
                        default=bool(opts.get("skip_special_coupons", False)),
                    )
                ] = bool
            if provider_type in (PROVIDER_REWE, PROVIDER_EDEKA):
                fields[
                    vol.Optional(
                        "user_token",
                        default=str(opts.get("user_token") or ""),
                    )
                ] = str
            if provider_type == PROVIDER_NORMA:
                fields[
                    vol.Optional(
                        "username",
                        default=str(
                            opts.get("username")
                            or self._entry.data.get("username")
                            or ""
                        ),
                    )
                ] = str
                fields[
                    vol.Optional(
                        "password",
                        default=str(
                            opts.get("password")
                            or self._entry.data.get("password")
                            or ""
                        ),
                    )
                ] = str
            schema = vol.Schema(fields)

        return self.async_show_form(
            step_id="init",
            data_schema=schema,  # type: ignore[arg-type]
        )
