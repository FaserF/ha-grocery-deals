"""PDF and plain-text parser for PENNY eBon digital receipts."""

from __future__ import annotations

import io
import re
from typing import Any


def parse_ebon_pdf(pdf_bytes: bytes) -> dict[str, Any]:
    """Extract structured data from a PENNY eBon PDF.

    Uses pypdf for pure-text extraction (no OCR needed).
    Returns a dict with items, total, savings, loyalty_points, etc.
    """
    try:
        import pypdf  # noqa: PLC0415
    except ImportError as exc:
        raise RuntimeError("pypdf is required for PDF parsing") from exc

    reader = pypdf.PdfReader(io.BytesIO(pdf_bytes))
    text = "\n".join(page.extract_text() or "" for page in reader.pages)
    return _parse_ebon_text(text)


def _parse_ebon_text(text: str) -> dict[str, Any]:
    """Parse the plain-text content extracted from a PENNY eBon PDF."""
    lines = text.splitlines()

    items: list[dict[str, Any]] = []
    total: float | None = None
    payment_method: str | None = None
    payment_amount: float | None = None
    date: str | None = None
    receipt_time: str | None = None
    receipt_number: str | None = None
    market_id: str | None = None
    cashier_id: str | None = None
    employee_id: str | None = None
    savings: float | None = None
    loyalty_points: int | None = None
    store_vat_id: str | None = None
    tax_breakdown: list[dict[str, Any]] = []

    _price_re = re.compile(
        r"^(.+?)\s{2,}(-?\d{1,3}(?:\.\d{3})*,\d{2})\s+([A-Z])(\s*\*)?$"
    )
    _qty_re = re.compile(r"^(\d+)\s+Stk\s+x\s+(\d{1,3}(?:\.\d{3})*,\d{2})")
    _total_re = re.compile(r"^SUMME\s+EUR\s+(-?\d{1,3}(?:\.\d{3})*,\d{2})")
    _payment_re = re.compile(r"^Geg\.\s+(.+?)\s+EUR\s+(-?\d{1,3}(?:\.\d{3})*,\d{2})")
    _datetime_re = re.compile(r"(\d{2}\.\d{2}\.\d{4})\s+(\d{2}:\d{2})\s+Bon-Nr\.:(\S+)")
    _market_re = re.compile(r"Markt:(\S+)\s+Kasse:(\S+)\s+Bed\.:(\S+)")
    _savings_re = re.compile(r"(-?\d{1,3}(?:\.\d{3})*,\d{2})\s+EUR\s+gespart")
    _loyalty_re = re.compile(r"(?:Sie erhalten|Du erh[äa]ltst)\s+(\d+)\s+Treuepunkt")
    _vat_id_re = re.compile(r"UID\s+Nr\.:\s*(\S+)")
    _tax_breakdown_re = re.compile(
        r"^([A-Z])=\s+(-?\d{1,3}(?:\.\d{3})*,\d{2})%\s+"
        r"(-?\d{1,3}(?:\.\d{3})*,\d{2})\s+"
        r"(-?\d{1,3}(?:\.\d{3})*,\d{2})\s+"
        r"(-?\d{1,3}(?:\.\d{3})*,\d{2})"
    )

    def _de_float(s: str) -> float:
        return float(s.replace(".", "").replace(",", "."))

    pending_item: dict[str, Any] | None = None
    for line in lines:
        line = line.strip()
        if not line:
            continue

        if pending_item is not None:
            m = _qty_re.match(line)
            if m:
                pending_item["quantity"] = int(m.group(1))
                pending_item["unit_price"] = _de_float(m.group(2))
                items.append(pending_item)
                pending_item = None
                continue
            items.append(pending_item)
            pending_item = None

        m = _total_re.match(line)
        if m:
            total = _de_float(m.group(1))
            continue

        m = _payment_re.match(line)
        if m:
            payment_method = m.group(1).strip()
            payment_amount = _de_float(m.group(2))
            continue

        m = _datetime_re.search(line)
        if m:
            date = m.group(1)
            receipt_time = m.group(2)
            receipt_number = m.group(3)
            continue

        m = _market_re.search(line)
        if m:
            market_id = m.group(1)
            cashier_id = m.group(2)
            employee_id = m.group(3)
            continue

        m = _savings_re.search(line)
        if m:
            savings = _de_float(m.group(1))
            continue

        m = _loyalty_re.search(line)
        if m:
            loyalty_points = int(m.group(1))
            continue

        m = _vat_id_re.search(line)
        if m:
            store_vat_id = m.group(1)
            continue

        m = _tax_breakdown_re.match(line)
        if m:
            tax_breakdown.append(
                {
                    "code": m.group(1),
                    "rate_percent": _de_float(m.group(2)),
                    "net": _de_float(m.group(3)),
                    "tax": _de_float(m.group(4)),
                    "gross": _de_float(m.group(5)),
                }
            )
            continue

        m = _price_re.match(line)
        if m:
            name = m.group(1).strip()
            price = _de_float(m.group(2))
            tax_code = m.group(3)
            discount_excluded = m.group(4) is not None and "*" in m.group(4)
            pending_item = {
                "name": name,
                "price": price,
                "tax_code": tax_code,
                "discount_excluded": discount_excluded,
                "quantity": 1,
                "unit_price": price,
            }

    if pending_item is not None:
        items.append(pending_item)

    return {
        "items": items,
        "total": total,
        "payment_method": payment_method,
        "payment_amount": payment_amount,
        "date": date,
        "time": receipt_time,
        "receipt_number": receipt_number,
        "market_id": market_id,
        "cashier_id": cashier_id,
        "employee_id": employee_id,
        "savings": savings,
        "loyalty_points": loyalty_points,
        "store_vat_id": store_vat_id,
        "tax_breakdown": tax_breakdown,
    }
