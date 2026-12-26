"""Pure filtering, date extraction, and metadata parsing helpers for Lidl Plus coupons."""

from __future__ import annotations

from typing import Any


def is_coupon_for_store(
    coupon: dict[str, Any],
    sec_name: str,
    is_online: bool,
    store_key: str,
    store_name: str | None = None,
    store_city: str | None = None,
) -> tuple[bool, list[str]]:
    """Return whether coupon matches the local store and extracted store IDs."""
    raw_stores = (
        coupon.get("stores")
        or coupon.get("storeIds")
        or coupon.get("storeKeys")
        or coupon.get("storeList")
        or []
    )
    store_ids: list[str] = []
    if isinstance(raw_stores, list):
        for st in raw_stores:
            if isinstance(st, dict):
                s_val = st.get("id") or st.get("storeId") or st.get("key")
            else:
                s_val = st
            if s_val:
                store_ids.append(str(s_val).strip())

    is_store_match = (not store_ids) or (store_key in store_ids)

    if is_online:
        return True, store_ids

    if store_ids and not is_store_match:
        return False, store_ids

    sec_lower = sec_name.lower()
    if sec_lower in (
        "allstores",
        "onlineshop",
        "online",
        "promotions",
        "personalizedsection",
        "storecoupons",
    ):
        return True, store_ids

    if sec_name in (store_name, store_key, store_city):
        return True, store_ids

    return False, store_ids


def is_coupon_activatable(
    coupon: dict[str, Any],
    is_special: bool,
    skip_special_coupons: bool,
) -> bool:
    """Return True if a coupon is eligible for activation."""
    if bool(coupon.get("isActivated", False) or coupon.get("activated", False)):
        return False

    avail = coupon.get("availability", {})
    if isinstance(avail, dict):
        if avail.get("apologizeStatus", False):
            return False
        if avail.get("isActivatable") is False:
            return False

    if coupon.get("apologizeStatus", False):
        return False
    if coupon.get("isLocked", False) or coupon.get("locked", False):
        return False
    if coupon.get("isCombinable") is False:
        return False
    if is_special and skip_special_coupons:
        return False

    return True


def _extract_dates(coupon: dict[str, Any]) -> tuple[str | None, str | None]:
    """Extract YYYY-MM-DD start and end dates from a coupon payload."""
    validity = coupon.get("validity", {})
    start_raw = (
        validity.get("start")
        if isinstance(validity, dict)
        else (coupon.get("startValidityDate") or coupon.get("startDate"))
    )
    if not start_raw:
        start_raw = coupon.get("startValidityDate") or coupon.get("startDate")

    end_raw = (
        validity.get("end")
        if isinstance(validity, dict)
        else (coupon.get("endValidityDate") or coupon.get("endDate"))
    )
    if not end_raw:
        end_raw = coupon.get("endValidityDate") or coupon.get("endDate")

    start_date = str(start_raw)[:10] if start_raw else None
    end_date = str(end_raw)[:10] if end_raw else None
    return start_date, end_date


def _parse_coupon_metadata(
    coupon: dict[str, Any], sec_name: str
) -> tuple[bool, bool, str, str | None, str | None, str | None]:
    """Extract normalized display and flag fields for a raw coupon dict."""
    discount_info = coupon.get("discount", {})
    discount_val = (
        discount_info.get("title")
        if isinstance(discount_info, dict)
        else (discount_info or coupon.get("discountTitle") or coupon.get("offerTitle"))
    )
    desc = coupon.get("description")
    if not desc and isinstance(discount_info, dict):
        desc = discount_info.get("description")

    images = coupon.get("images")
    fallback_img = (
        images[0].get("url")
        if isinstance(images, list) and images and isinstance(images[0], dict)
        else None
    )
    image_url = coupon.get("image") or coupon.get("imageUrl") or fallback_img
    c_type = coupon.get("type") or "Standard"
    special_obj = coupon.get("specialPromotion")
    special_tag = special_obj.get("tag") if isinstance(special_obj, dict) else None
    is_online = bool(coupon.get("isOnlineShop", False)) or sec_name.lower() in (
        "onlineshop",
        "online",
    )
    is_special = bool(
        coupon.get("isSpecial", False)
        or special_tag
        or c_type in ("Special", "AssignablePromotion")
    )
    return is_online, is_special, c_type, discount_val, desc, image_url
