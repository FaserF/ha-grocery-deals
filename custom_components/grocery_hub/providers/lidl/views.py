"""HTTP views for Lidl Plus receipts inside Grocery Hub."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from ...const import DOMAIN

_LOGGER = logging.getLogger(__name__)


class LidlReceiptView(HomeAssistantView):
    """Expose Lidl Plus receipt details."""

    url = "/api/grocery_hub/lidl/{entry_id}/receipts/{receipt_id}"
    name = "api:grocery_hub:lidl:receipt"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize view."""
        self.hass = hass

    async def get(self, request: Any, entry_id: str, receipt_id: str) -> Any:
        """Return receipt details from a configured Lidl provider entry."""
        providers = self.hass.data.get(DOMAIN, {}).get("providers", {})
        coordinator = providers.get(entry_id)
        if coordinator is None:
            return self.json({"error": "Lidl account not found"}, status_code=404)
        for receipt in coordinator.get_receipts():
            if receipt.id == receipt_id:
                return self.json(
                    {"receipt_id": receipt_id, "receipt": receipt.to_dict()}
                )
        return self.json({"error": "Receipt ID not found"}, status_code=404)
