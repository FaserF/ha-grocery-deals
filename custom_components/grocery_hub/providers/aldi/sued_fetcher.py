"""ALDI Süd Publitas weekly flyer fetcher."""

from __future__ import annotations

import datetime
import logging
import re
from typing import Any

import aiohttp

_LOGGER = logging.getLogger(__name__)


async def fetch_sued_leaflet(
    session: aiohttp.ClientSession, slug: str
) -> list[dict[str, Any]]:
    """Fetch product hotspots across all page spreads of an ALDI Süd flyer."""
    base_url = (
        slug.rstrip("/")
        if slug.startswith(("http://", "https://"))
        else f"https://prospekt.aldi-sued.de/{slug}"
    )
    async with session.get(base_url, timeout=aiohttp.ClientTimeout(total=20)) as resp:
        resp.raise_for_status()
        html = await resp.text()

    num_match = re.search(r'"numPages"\s*:\s*(\d+)', html)
    if not num_match:
        return []
    num_pages = int(num_match.group(1))
    spreads = ["1"]
    for i in range(2, num_pages, 2):
        spreads.append(str(i) if i == num_pages else f"{i}-{i + 1}")
    if num_pages % 2 == 0 and num_pages > 1:
        spreads.append(str(num_pages))

    discounts: list[dict[str, Any]] = []
    for spread in spreads:
        page_url = f"{base_url}/page/{spread}/hotspots_data.json"
        try:
            async with session.get(
                page_url, timeout=aiohttp.ClientTimeout(total=15)
            ) as resp:
                if resp.status != 200:
                    continue
                hotspots = await resp.json(content_type=None)
            for hs in hotspots or []:
                if not isinstance(hs, dict) or hs.get("type") != "product":
                    continue
                for prod in hs.get("products") or []:
                    if not isinstance(prod, dict):
                        continue
                    title = str(prod.get("title") or "").strip()
                    brand = str(
                        prod.get("brand") or prod.get("brandName") or ""
                    ).strip()
                    if brand and brand.lower() not in title.lower():
                        title = f"{brand} {title}"
                    if not title:
                        continue
                    orig_price = prod.get("price") or ""
                    disc_price = prod.get("discountedPrice") or orig_price
                    photos = prod.get("photoUrls") or []
                    photo_url = ""
                    if photos and isinstance(photos[0], dict):
                        photo_url = str(
                            photos[0].get("full") or photos[0].get("thumb") or ""
                        )
                    if photo_url.startswith("/"):
                        photo_url = f"https://prospekt.aldi-sued.de{photo_url}"
                    discounts.append(
                        {
                            "product": title,
                            "brand": brand,
                            "price": disc_price,
                            "old_price": orig_price if orig_price != disc_price else "",
                            "base_price": str(prod.get("description") or ""),
                            "picture_link": photo_url,
                            "category": str(prod.get("productType") or "Angebote"),
                        }
                    )
        except (aiohttp.ClientError, KeyError, TypeError, ValueError) as err:
            _LOGGER.debug("ALDI Süd spread %s failed: %s", spread, err)
    return discounts


async def fetch_sued_data(session: aiohttp.ClientSession) -> dict[str, Any]:
    """Fetch current and next week ALDI Süd offers via Publitas API wrapper."""
    current_week = datetime.datetime.now(datetime.UTC).date().isocalendar().week
    url = f"https://services.publitas.com/aldi-sud/api-wrapper/pub-by-week?week={current_week}"
    async with session.get(url, timeout=aiohttp.ClientTimeout(total=20)) as resp:
        resp.raise_for_status()
        wrapper = await resp.json(content_type=None)
    if not isinstance(wrapper, dict) or not wrapper:
        return {"discounts": [], "prospekt_url": "https://prospekt.aldi-sued.de/"}
    sorted_weeks = sorted(wrapper.keys())
    cur = wrapper[sorted_weeks[0]]
    slug = str(cur.get("slug") or "")
    prospekt_url = (
        f"https://prospekt.aldi-sued.de/{slug}/"
        if slug
        else "https://prospekt.aldi-sued.de/"
    )
    discounts = await fetch_sued_leaflet(session, slug) if slug else []
    valid_until = str(cur.get("valid_date") or "")
    for item in discounts:
        item.setdefault("valid_until", valid_until)
    return {
        "discounts": discounts,
        "valid_until": valid_until,
        "prospekt_url": prospekt_url,
        "is_nord": False,
    }
