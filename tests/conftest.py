"""Fixtures for Grocery Hub tests."""

import sys
import types

import pytest

# Mock fcntl module for Windows compatibility during Home Assistant test initialization
if sys.platform == "win32":
    fcntl = types.ModuleType("fcntl")
    fcntl.fcntl = lambda *args, **kwargs: 0  # type: ignore[attr-defined]
    fcntl.ioctl = lambda *args, **kwargs: 0  # type: ignore[attr-defined]
    sys.modules["fcntl"] = fcntl

    try:
        import pytest_socket

        pytest_socket.disable_socket = lambda *args, **kwargs: None
        pytest_socket.enable_socket()
    except ImportError:
        pass


@pytest.fixture(autouse=True)
async def enable_custom_integrations(hass, monkeypatch):
    """Enable custom integrations and mark frontend/panel_custom loaded in tests."""
    hass.data.pop("custom_components", None)
    hass.config.components.add("frontend")
    hass.config.components.add("panel_custom")

    async def _noop_fetch(*_args, **_kwargs):
        return None

    monkeypatch.setattr(
        "custom_components.grocery_hub.self_update_base.async_fetch_github_release",
        _noop_fetch,
    )
