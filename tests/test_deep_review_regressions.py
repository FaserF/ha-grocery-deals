"""Regression tests for deep-review hardening, splits, parity, and redaction."""

from __future__ import annotations

import json
import sys
import types
from pathlib import Path

from custom_components.grocery_hub.const import ISSUE_KEYS_TO_REDACT
from custom_components.grocery_hub.providers.penny.ebon_parser import _parse_ebon_text

INTEGRATION_DIR = (
    Path(__file__).resolve().parents[1] / "custom_components" / "grocery_hub"
)


def _flatten_keys(obj: dict[str, object], prefix: str = "") -> set[str]:
    keys: set[str] = set()
    for key, val in obj.items():
        path = f"{prefix}.{key}" if prefix else key
        if isinstance(val, dict):
            keys |= _flatten_keys(val, path)
        else:
            keys.add(path)
    return keys


def test_translations_parity_and_data_descriptions() -> None:
    """Ensure strings.json == en.json, de.json parity, and 100% data_description."""
    strings = json.loads((INTEGRATION_DIR / "strings.json").read_text(encoding="utf-8"))
    en = json.loads(
        (INTEGRATION_DIR / "translations" / "en.json").read_text(encoding="utf-8")
    )
    de = json.loads(
        (INTEGRATION_DIR / "translations" / "de.json").read_text(encoding="utf-8")
    )

    assert strings == en
    assert _flatten_keys(strings) == _flatten_keys(de)

    for section in ("config", "options"):
        for step_id, step in strings.get(section, {}).get("step", {}).items():
            data = step.get("data", {})
            desc = step.get("data_description", {})
            missing = [k for k in data if k not in desc or not str(desc[k]).strip()]
            assert not missing, (
                f"Missing data_description in {section}.step.{step_id}: {missing}"
            )


def test_diagnostics_redaction_keys_complete() -> None:
    """Sensitive credentials and local paths must be included in ISSUE_KEYS_TO_REDACT."""
    required = {
        "token",
        "refresh_token",
        "access_token",
        "user_token",
        "github_token",
        "password",
        "card_number",
        "rewe_id",
        "zip_code",
        "cert_path",
        "key_path",
        "cookies",
    }
    assert required.issubset(ISSUE_KEYS_TO_REDACT)


def test_image_proxy_ssrf_allowlist() -> None:
    """Verify SSRF allowlist rejects HTTP, IP literals, and untrusted hosts."""
    from custom_components.grocery_hub.image_proxy import is_allowed_image_url

    assert is_allowed_image_url("https://img.rewe-static.de/product/1.jpg")
    assert not is_allowed_image_url("http://img.rewe-static.de/product/1.jpg")
    assert not is_allowed_image_url("https://127.0.0.1/secret.png")
    assert not is_allowed_image_url("https://[::1]/secret.png")
    assert not is_allowed_image_url("https://evil.example.com/a.png")


def test_penny_ebon_parser_split() -> None:
    """Verify extracted PENNY eBon parser handles German decimal formatting."""
    sample = (
        "Milch 1L  1,19 A\n"
        "2 Stk x 1,19\n"
        "SUMME EUR 2,38\n"
        "01.12.2026 12:34 Bon-Nr.:12345\n"
        "1,00 EUR gespart\n"
    )
    parsed = _parse_ebon_text(sample)
    assert parsed["total"] == 2.38
    assert parsed["savings"] == 1.0
    assert parsed["receipt_number"] == "12345"
    assert len(parsed["items"]) == 1
    assert parsed["items"][0]["quantity"] == 2


def test_lidl_coupon_helpers_split() -> None:
    """Verify extracted Lidl coupon helper functions work cleanly."""
    from custom_components.grocery_hub.providers.lidl.coupon_helpers import (
        is_coupon_activatable,
        is_coupon_for_store,
    )

    ok, ids = is_coupon_for_store({"storeIds": ["100"]}, "AllStores", False, "100")
    assert ok is True
    assert ids == ["100"]

    ok_other, _ = is_coupon_for_store({"storeIds": ["200"]}, "AllStores", False, "100")
    assert ok_other is False

    assert is_coupon_activatable({"isActivated": False}, False, False) is True
    assert is_coupon_activatable({"isActivated": True}, False, False) is False
    assert is_coupon_activatable({"isActivated": False}, True, True) is False


def test_python_files_within_500_line_limit() -> None:
    """Verify all Python source files under custom_components stay <= 500 lines."""
    oversized = []
    for path in sorted(INTEGRATION_DIR.rglob("*.py")):
        lines = len(path.read_text(encoding="utf-8").splitlines())
        if lines > 500:
            oversized.append(f"{path.relative_to(INTEGRATION_DIR)}:{lines}")
    assert not oversized, f"Oversized Python files (>500 LOC): {oversized}"


def test_panel_loader_imports_without_faserf_ha_templates(monkeypatch) -> None:
    """Verify panel_loader falls back cleanly when faserf_ha_templates is absent."""
    monkeypatch.setitem(
        sys.modules, "faserf_ha_templates", types.ModuleType("faserf_ha_templates")
    )
    mod = __import__(
        "custom_components.grocery_hub.frontend.panel_loader",
        fromlist=["async_setup_ha_panel_frontend"],
    )
    assert callable(mod.async_setup_ha_panel_frontend)
    assert callable(mod.async_register_ha_panel)
