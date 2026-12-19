"""Tests for Grocery Hub normalized models, image proxy, and flyer grouping."""

from __future__ import annotations

from custom_components.grocery_hub.hub_coordinator import _group_flyer_pages
from custom_components.grocery_hub.image_proxy import is_allowed_image_url
from custom_components.grocery_hub.models import (
    build_offer,
    compute_discount_percent,
    normalize_category,
    parse_price_value,
)


def test_parse_price_and_discount() -> None:
    """Verify EUR price parsing and discount percentage calculation."""
    assert parse_price_value("1,49 €") == 1.49
    assert parse_price_value("2.99") == 2.99
    assert parse_price_value(None) is None
    assert compute_discount_percent(1.49, 2.29) == 35
    assert compute_discount_percent(1.0, 2.0, "SPAR -25%") == 25


def test_normalize_category() -> None:
    """Verify heterogeneous category names map cleanly to flyer chapters."""
    assert normalize_category("Frisches Obst") == "Obst & Gemüse"
    assert normalize_category("", "Markenbutter 250g") == "Kühlung & Molkerei"
    assert normalize_category("Sonderposten", "Bohrmaschine") == "Angebote der Woche"


def test_build_offer_and_group_pages() -> None:
    """Verify CatalogOffer normalization and flyer page grouping."""
    offers = [
        build_offer(
            provider="rewe",
            entry_id="e1",
            market_title="REWE Markt",
            title=f"Bio Apfel {i}",
            price_raw="1,49 €",
            old_price_raw="2,29 €",
            category="Obst",
        )
        for i in range(8)
    ]
    assert offers[0].discount_percent == 35
    assert offers[0].discount_badge == "-35%"
    pages = _group_flyer_pages(offers, per_page=6)
    assert "rewe" in pages
    assert len(pages["rewe"]) == 2
    assert len(pages["rewe"][0]["items"]) == 6
    assert len(pages["rewe"][1]["items"]) == 2


def test_image_proxy_allowlist_ssrf() -> None:
    """Verify HTTPS supermarket CDN allowlist blocks HTTP, IPs, and unknown hosts."""
    assert is_allowed_image_url("https://img.rewe-static.de/product/123.jpg") is True
    assert is_allowed_image_url("https://www.lidl.de/assets/img.webp") is True
    assert is_allowed_image_url("https://api.lidlplus.com/img.png") is True
    assert is_allowed_image_url("http://img.rewe-static.de/product/123.jpg") is False
    assert is_allowed_image_url("https://127.0.0.1/secret.png") is False
    assert is_allowed_image_url("https://169.254.169.254/latest/meta-data") is False
    assert is_allowed_image_url("https://evil.example.com/x.png") is False
