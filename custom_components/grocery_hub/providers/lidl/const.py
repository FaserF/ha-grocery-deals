"""Constants and helpers for the Lidl provider module."""

from __future__ import annotations

from typing import Final

SUPPORTED_COUNTRIES: Final[tuple[str, ...]] = (
    "DE",
    "AT",
    "CH",
    "NL",
    "BE",
    "ES",
    "FR",
    "IT",
    "PL",
    "PT",
    "UK",
)

_LANG_MAP: Final[dict[str, str]] = {
    "DE": "de-DE",
    "AT": "de-AT",
    "CH": "de-CH",
    "NL": "nl-NL",
    "BE": "nl-BE",
    "ES": "es-ES",
    "FR": "fr-FR",
    "IT": "it-IT",
    "PL": "pl-PL",
    "PT": "pt-PT",
    "UK": "en-GB",
}


def language_for_country(country: str) -> str:
    """Return default Accept-Language header for a Lidl country code."""
    return _LANG_MAP.get(country.upper(), "de-DE")
