"""Authenticated, SSRF-safe image proxy for supermarket catalog images."""

from __future__ import annotations

import ipaddress
import logging
from contextlib import suppress
from urllib.parse import urlparse

from aiohttp import ClientTimeout, web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import ALLOWED_IMAGE_HOSTS

_LOGGER = logging.getLogger(__name__)
_MAX_IMAGE_BYTES = 5 * 1024 * 1024  # 5 MB hard cap
_ALLOWED_CONTENT_TYPES = (
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/avif",
)


def is_allowed_image_url(raw_url: str) -> bool:
    """Validate that raw_url is HTTPS and belongs to an allowlisted supermarket CDN."""
    if not raw_url:
        return False
    try:
        parsed = urlparse(raw_url)
    except Exception:
        return False
    if parsed.scheme != "https":
        return False
    host = (parsed.hostname or "").lower().rstrip(".")
    if not host:
        return False
    # Reject raw IP literals (IPv4/IPv6/loopback/private/link-local)
    with suppress(ValueError):
        ipaddress.ip_address(host)
        return False
    return any(host == dom or host.endswith(f".{dom}") for dom in ALLOWED_IMAGE_HOSTS)


class GroceryImageProxyView(HomeAssistantView):
    """Proxies allowlisted supermarket CDN images with caching and SSRF checks."""

    url = "/api/grocery_hub/image"
    name = "api:grocery_hub:image"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize image proxy view."""
        self.hass = hass

    async def get(self, request: web.Request) -> web.StreamResponse:
        """Fetch and stream an allowlisted remote catalog image."""
        raw_url = str(request.query.get("url") or "").strip()
        if not is_allowed_image_url(raw_url):
            return web.Response(status=403, text="Image host not allowed")

        session = async_get_clientsession(self.hass)
        try:
            async with session.get(
                raw_url,
                allow_redirects=False,
                timeout=ClientTimeout(total=12),
                headers={"Accept": "image/*"},
            ) as resp:
                if resp.status != 200:
                    return web.Response(status=502, text="Upstream image unavailable")
                ctype = (resp.content_type or "").lower()
                if not any(ctype.startswith(a) for a in _ALLOWED_CONTENT_TYPES):
                    return web.Response(status=415, text="Unsupported image type")
                content_len = resp.content_length
                if content_len is not None and content_len > _MAX_IMAGE_BYTES:
                    return web.Response(status=413, text="Image too large")
                data = await resp.content.read(_MAX_IMAGE_BYTES + 1)
                if len(data) > _MAX_IMAGE_BYTES:
                    return web.Response(status=413, text="Image too large")
                return web.Response(
                    body=data,
                    content_type=ctype,
                    headers={"Cache-Control": "public, max-age=86400"},
                )
        except Exception as err:
            _LOGGER.debug("Image proxy fetch failed for %s: %s", raw_url, err)
            return web.Response(status=502, text="Image fetch error")
