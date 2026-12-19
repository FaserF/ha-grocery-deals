"""Normalized data models and helpers for Grocery Hub."""

from __future__ import annotations

import hashlib
import re
from dataclasses import asdict, dataclass, field
from typing import Any

from .const import STORE_THEMES

_CATEGORY_RULES: tuple[tuple[str, tuple[str, ...]], ...] = (
    (
        "Obst & Gemüse",
        ("obst", "gemüse", "gemuese", "salat", "frucht", "apfel", "tomat", "kartoffel"),
    ),
    (
        "Fleisch & Wurst",
        ("fleisch", "wurst", "fisch", "geflügel", "gefluegel", "steak", "schinken"),
    ),
    (
        "Kühlung & Molkerei",
        ("kühl", "kuehl", "molkerei", "milch", "käse", "kaese", "joghurt", "butter"),
    ),
    (
        "Brot & Backwaren",
        ("brot", "backwaren", "brötchen", "kuchen", "gebäck", "back"),
    ),
    (
        "Tiefkühl",
        ("tiefkühl", "tiefkuehl", "eis", "pizza", "tk "),
    ),
    (
        "Getränke",
        ("getränk", "getraenk", "bier", "wein", "saft", "wasser", "cola", "kaffee"),
    ),
    (
        "Süßwaren & Snacks",
        ("süß", "suess", "snack", "schoko", "chips", "keks", "nasch"),
    ),
    (
        "Vorrat & Konserven",
        ("vorrat", "nudel", "pasta", "reis", "konserv", "öl", "gewürz", "müsli"),
    ),
    (
        "Haushalt & Drogerie",
        ("haushalt", "drogerie", "wasch", "putz", "hygiene", "tier", "baby"),
    ),
    (
        "Non-Food & Technik",
        ("non-food", "nonfood", "werkzeug", "technik", "garten", "mode", "wohnen"),
    ),
)


def parse_price_value(price_raw: Any) -> float | None:
    """Extract numeric EUR float from strings like '1,49 €' or '1.49'."""
    if price_raw is None or isinstance(price_raw, bool):
        return None
    if isinstance(price_raw, (int, float)):
        val = float(price_raw)
        return val if val >= 0 else None

    text = str(price_raw).replace("\xa0", " ").strip()
    if not text:
        return None
    match = re.search(r"(\d+(?:[.,]\d{1,2})?)", text)
    if not match:
        return None
    try:
        return float(match.group(1).replace(",", "."))
    except ValueError:
        return None


def format_price_eur(value: float | None, fallback: str = "") -> str:
    """Format a float price as German EUR string e.g. '1,49 €'."""
    if value is None:
        return fallback.strip()
    return f"{value:.2f} €".replace(".", ",")


def compute_discount_percent(
    price: float | None, old_price: float | None, badge: str = ""
) -> int | None:
    """Compute percentage discount from price/old_price or explicit badge text."""
    if badge:
        match = re.search(r"-\s*(\d{1,2})\s*%", badge)
        if match:
            return int(match.group(1))
    if price is not None and old_price is not None and old_price > price > 0:
        pct = round((1.0 - (price / old_price)) * 100)
        if 1 <= pct <= 95:
            return pct
    return None


def normalize_category(raw_category: str | None, title: str = "") -> str:
    """Map heterogeneous store categories to unified German flyer chapters."""
    source = f"{raw_category or ''} {title}".lower()
    if raw_category:
        cleaned = raw_category.strip()
        if cleaned and len(cleaned) <= 36:
            low = cleaned.lower()
            for label, keywords in _CATEGORY_RULES:
                if any(kw in low for kw in keywords):
                    return label
    for label, keywords in _CATEGORY_RULES:
        if any(kw in source for kw in keywords):
            return label
    return "Angebote der Woche"


def make_offer_id(provider: str, entry_id: str, title: str, price: str) -> str:
    """Generate a deterministic short offer ID."""
    seed = f"{provider}|{entry_id}|{title.strip().lower()}|{price.strip()}"
    return hashlib.sha1(seed.encode("utf-8"), usedforsecurity=False).hexdigest()[:12]


@dataclass(slots=True)
class CatalogOffer:
    """Normalized supermarket offer for the simulated digital Blätterkatalog."""

    id: str
    provider: str
    store_name: str
    market_title: str
    entry_id: str
    title: str
    brand: str = ""
    category: str = "Angebote der Woche"
    price: float | None = None
    price_display: str = ""
    old_price: float | None = None
    old_price_display: str = ""
    discount_percent: int | None = None
    discount_badge: str = ""
    base_price: str = ""
    image_url: str = ""
    valid_from: str = ""
    valid_until: str = ""
    prospekt_url: str = ""
    is_bonus: bool = False
    is_next_week: bool = False

    def to_dict(self) -> dict[str, Any]:
        """Serialize offer to JSON-safe dict."""
        return asdict(self)


def build_offer(
    *,
    provider: str,
    entry_id: str,
    market_title: str,
    title: str,
    price_raw: Any,
    old_price_raw: Any = None,
    discount_badge: str = "",
    base_price: str = "",
    image_url: str = "",
    category: str = "",
    brand: str = "",
    valid_from: str = "",
    valid_until: str = "",
    prospekt_url: str = "",
    is_bonus: bool = False,
    is_next_week: bool = False,
) -> CatalogOffer:
    """Construct a normalized CatalogOffer from raw provider fields."""
    theme = STORE_THEMES.get(provider, STORE_THEMES["rewe"])
    price_num = parse_price_value(price_raw)
    old_num = parse_price_value(old_price_raw)
    price_disp = format_price_eur(price_num, str(price_raw or ""))
    old_disp = format_price_eur(old_num, str(old_price_raw or ""))
    disc_pct = compute_discount_percent(price_num, old_num, discount_badge)
    badge = discount_badge.strip()
    if not badge and disc_pct:
        badge = f"-{disc_pct}%"
    elif not badge and is_bonus:
        badge = "APP-DEAL"
    clean_title = title.strip()
    return CatalogOffer(
        id=make_offer_id(provider, entry_id, clean_title, price_disp),
        provider=provider,
        store_name=theme["name"],
        market_title=market_title,
        entry_id=entry_id,
        title=clean_title,
        brand=brand.strip(),
        category=normalize_category(category, clean_title),
        price=price_num,
        price_display=price_disp,
        old_price=old_num,
        old_price_display=old_disp,
        discount_percent=disc_pct,
        discount_badge=badge,
        base_price=base_price.strip(),
        image_url=image_url.strip(),
        valid_from=valid_from.strip(),
        valid_until=valid_until.strip(),
        prospekt_url=prospekt_url.strip() or theme["prospekt_url"],
        is_bonus=is_bonus,
        is_next_week=is_next_week,
    )


@dataclass(slots=True)
class LoyaltyCardInfo:
    """Loyalty card metadata exposed to the Loyalty tab."""

    provider: str
    store_name: str
    entry_id: str
    title: str
    card_number: str
    entity_id: str | None = None
    image_url: str | None = None

    def to_dict(self) -> dict[str, Any]:
        """Serialize loyalty card metadata."""
        return asdict(self)


@dataclass(slots=True)
class CouponInfo:
    """Digital coupon (e.g. Lidl Plus / Norma) exposed to the Loyalty tab."""

    id: str
    provider: str
    store_name: str
    entry_id: str
    title: str
    discount: str = ""
    description: str = ""
    image_url: str = ""
    valid_until: str = ""
    activated: bool = False

    def to_dict(self) -> dict[str, Any]:
        """Serialize coupon metadata."""
        return asdict(self)


@dataclass(slots=True)
class ReceiptInfo:
    """Digital receipt (e.g. PENNY eBon) exposed to the Loyalty tab."""

    id: str
    provider: str
    store_name: str
    entry_id: str
    date: str
    total: float | None = None
    total_display: str = ""
    market: str = ""
    item_count: int = 0
    items: list[dict[str, Any]] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        """Serialize receipt metadata."""
        return asdict(self)
