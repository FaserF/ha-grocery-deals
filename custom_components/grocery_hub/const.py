"""Constants for the unified Grocery Hub integration."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "grocery_hub"
ATTRIBUTION: Final = (
    "Data provided by REWE, EDEKA/Netto, Lidl, ALDI Nord/Süd, Norma and PENNY"
)
PLATFORMS: Final = ["sensor", "binary_sensor", "button", "image", "update"]

# Provider discriminators stored in entry.data[CONF_PROVIDER_TYPE]
CONF_PROVIDER_TYPE: Final = "provider_type"
CONF_MIGRATED_FROM: Final = "migrated_from"

PROVIDER_HUB: Final = "hub"
PROVIDER_REWE: Final = "rewe"
PROVIDER_EDEKA: Final = "edeka"
PROVIDER_LIDL: Final = "lidl"
PROVIDER_ALDI: Final = "aldi"
PROVIDER_NORMA: Final = "norma"
PROVIDER_PENNY: Final = "penny"

ALL_PROVIDERS: Final[tuple[str, ...]] = (
    PROVIDER_REWE,
    PROVIDER_EDEKA,
    PROVIDER_LIDL,
    PROVIDER_ALDI,
    PROVIDER_NORMA,
    PROVIDER_PENNY,
)

LEGACY_DOMAINS: Final[tuple[str, ...]] = (
    "grocery_deals",
    "rewe",
    "edeka",
    "lidl",
    "aldi",
    "norma",
    "penny",
)

# Shared configuration keys
CONF_PRODUCT_FILTERS: Final = "product_filters"
CONF_UPDATE_INTERVAL: Final = "update_interval"
CONF_AUTO_DETECT_PROVIDERS: Final = "auto_detect_providers"
CONF_ENABLED_PROVIDERS: Final = "enabled_providers"
CONF_SHOW_IN_SIDEBAR: Final = "show_in_sidebar"
CONF_DEFAULT_TODO_ENTITY: Final = "default_todo_entity"
CONF_SYNC_RECEIPTS_FINANCE_HUB: Final = "sync_receipts_to_finance_hub"
CONF_LEGACY_CLEANUP_MODE: Final = "legacy_cleanup_mode"
CONF_REMOVE_LEGACY_MARKETPLACE_REPOS: Final = "remove_legacy_marketplace_repos"
CONF_DEFAULT_VIEW_MODE: Final = "default_view_mode"
CONF_OFFERS_PER_PAGE: Final = "offers_per_page"
CONF_CARD_NUMBER: Final = "card_number"
CONF_MARKET_ID: Final = "market_id"
CONF_ZIP_CODE: Final = "zip_code"
CONF_MARKET_NAME: Final = "market_name"
CONF_AUTO_ACTIVATE_COUPONS: Final = "auto_activate_coupons"

# Defaults
DEFAULT_UPDATE_INTERVAL: Final = 6  # hours
MIN_UPDATE_INTERVAL: Final = 1  # hours
MAX_UPDATE_INTERVAL: Final = 24  # hours
DEFAULT_SHOW_IN_SIDEBAR: Final = True
DEFAULT_LEGACY_CLEANUP_MODE: Final = "remove"
DEFAULT_VIEW_MODE: Final = "flipbook"
DEFAULT_OFFERS_PER_PAGE: Final = 6
LEGACY_MARKETPLACE_REPOS: Final[tuple[str, ...]] = (
    "faserf/ha-rewe",
    "faserf/ha-edeka",
    "faserf/ha-lidl",
    "faserf/ha-aldi",
    "faserf/ha-norma",
    "faserf/ha-penny",
)

# Store brand themes for simulated Blätterkatalog UI
STORE_THEMES: Final[dict[str, dict[str, str]]] = {
    "rewe": {
        "name": "REWE",
        "primary": "#CC071E",
        "accent": "#FFD400",
        "badge_bg": "#CC071E",
        "badge_fg": "#FFFFFF",
        "price_bg": "#FFEC00",
        "price_fg": "#111111",
        "prospekt_url": "https://www.rewe.de/angebote/",
    },
    "edeka": {
        "name": "EDEKA",
        "primary": "#004B93",
        "accent": "#FFED00",
        "badge_bg": "#004B93",
        "badge_fg": "#FFED00",
        "price_bg": "#FFED00",
        "price_fg": "#004B93",
        "prospekt_url": "https://www.edeka.de/eh/angebote.jsp",
    },
    "netto": {
        "name": "Netto",
        "primary": "#FFD500",
        "accent": "#D6001C",
        "badge_bg": "#D6001C",
        "badge_fg": "#FFFFFF",
        "price_bg": "#D6001C",
        "price_fg": "#FFFFFF",
        "prospekt_url": "https://www.netto-online.de/angebote/",
    },
    "lidl": {
        "name": "Lidl",
        "primary": "#0050AA",
        "accent": "#FFF000",
        "badge_bg": "#E60A14",
        "badge_fg": "#FFFFFF",
        "price_bg": "#FFF000",
        "price_fg": "#0050AA",
        "prospekt_url": "https://www.lidl.de/c/prospekte/s10008344",
    },
    "aldi_sued": {
        "name": "ALDI Süd",
        "primary": "#001F6B",
        "accent": "#F39200",
        "badge_bg": "#E30613",
        "badge_fg": "#FFFFFF",
        "price_bg": "#FFDE00",
        "price_fg": "#001F6B",
        "prospekt_url": "https://prospekt.aldi-sued.de/",
    },
    "aldi_nord": {
        "name": "ALDI Nord",
        "primary": "#004792",
        "accent": "#F59C00",
        "badge_bg": "#E30613",
        "badge_fg": "#FFFFFF",
        "price_bg": "#FFD500",
        "price_fg": "#002B5C",
        "prospekt_url": "https://www.aldi-nord.de/prospekte.html",
    },
    "aldi": {
        "name": "ALDI",
        "primary": "#001F6B",
        "accent": "#F39200",
        "badge_bg": "#E30613",
        "badge_fg": "#FFFFFF",
        "price_bg": "#FFDE00",
        "price_fg": "#001F6B",
        "prospekt_url": "https://prospekt.aldi-sued.de/",
    },
    "norma": {
        "name": "Norma",
        "primary": "#E25303",
        "accent": "#FFC800",
        "badge_bg": "#D91E18",
        "badge_fg": "#FFFFFF",
        "price_bg": "#FFC800",
        "price_fg": "#111111",
        "prospekt_url": "https://www.norma-online.de/de/angebote/",
    },
    "penny": {
        "name": "PENNY",
        "primary": "#CD1414",
        "accent": "#FFD400",
        "badge_bg": "#CD1414",
        "badge_fg": "#FFFFFF",
        "price_bg": "#FFD400",
        "price_fg": "#CD1414",
        "prospekt_url": "https://www.penny.de/angebote",
    },
}

# Sensor attributes
ATTR_MATCH_COUNT: Final = "match_count"
ATTR_BEST_PRICE: Final = "best_price"
ATTR_BEST_STORE: Final = "best_store"
ATTR_ON_SALE: Final = "on_sale"
ATTR_ON_SALE_STORES: Final = "on_sale_stores"
ATTR_OFFERS: Final = "offers"
ATTR_ALL_PRICES: Final = "all_prices"
ATTR_LAST_SEARCH: Final = "last_search"

# SSRF-safe CDN domain allowlist for /api/grocery_hub/image
ALLOWED_IMAGE_HOSTS: Final[tuple[str, ...]] = (
    "rewe-static.de",
    "rewe.de",
    "edeka.de",
    "edeka-verbund.de",
    "lidl.de",
    "lidl.com",
    "lidl-flyer.com",
    "lidl-cdn.com",
    "lidlplus.com",
    "aldi-sued.de",
    "aldi-nord.de",
    "aldi-cdn.com",
    "norma-online.de",
    "netto-online.de",
    "penny.de",
    "akamaized.net",
    "cloudfront.net",
    "ctfassets.net",
    "scene7.com",
    "bonial.biz",
    "kaufda.de",
    "marktguru.de",
    "publitas.com",
    "schwarz.de",
)

# Diagnostics redaction keys (HA 2026.12+)
ISSUE_KEYS_TO_REDACT: Final[set[str]] = {
    "token",
    "refresh_token",
    "access_token",
    "user_token",
    "github_token",
    "password",
    "pin",
    "email",
    "username",
    "card_number",
    "loyalty_id",
    "rewe_id",
    "phone",
    "address",
    "street",
    "zip_code",
    "cert_path",
    "key_path",
    "cookies",
}
