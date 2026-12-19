<!-- ha-marketplace:exclude-start -->
# Grocery Hub (`grocery_hub`)

[![CI](https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml/badge.svg)](https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml)
[![Home Assistant Marketplace](https://img.shields.io/badge/HA-Marketplace-blue.svg?style=flat-square)](https://my.home-assistant.io/redirect/marketplace_repository/?repository=FaserF/ha-grocery-hub&category=integration)
<!-- ha-marketplace:exclude-end -->

Unified Home Assistant Supermarket Hub & **Simulated Digital *Blätterkatalog*** Web UI consolidating **REWE**, **EDEKA / Netto Marken-Discount**, **Lidl (+ Lidl Plus)**, **ALDI (Nord & Süd)**, **Norma**, and **PENNY (eBons)** into a single integration.

> [!NOTE]
> **Automatic Migration:** Existing active config entries from `grocery_deals`, `rewe`, `edeka`, `lidl`, `aldi`, `norma`, and `penny` are **automatically migrated and disabled** on startup by `grocery_hub`.

## Supported Supermarkets

| Provider | Offers & Flyers | Loyalty Card QR | Extras |
|---|---|---|---|
| **REWE** | Current & next week, Bonus | ✅ | Auto mTLS cert bootstrap |
| **EDEKA / Netto** | Weekly & app deals | ✅ | Mobile B2C JSON API + Netto |
| **Lidl / Lidl Plus** | Weekly offers & brochures | ✅ | Coupons + 1-click activate |
| **ALDI (Nord & Süd)** | Weekly flyers & hotspots | — | Publitas flyer spreads |
| **Norma** | Weekly discounts | ✅ | Coupons |
| **PENNY** | — | — | eBon PDF receipts & spend tracking |

## Embedded Web UI (`Grocery Hub` sidebar panel)

- **Start Page — Simulated Digital *Blätterkatalog***: Store-branded 2-page desktop spreads / single mobile pages, category chapter jump pills, authentic yellow/red price tags, UVP strikethrough, `-XX%` badges, base prices, swipe/keyboard `←/→` navigation, and automatic fallback to the SSRF-safe `/api/grocery_hub/image` proxy.
- **Grid & Compare**: Instant search, discount/price/store sorting, bonus-only filter, and Watchlist cross-store best-price comparison.
- **1-Click Shopping List**: Add any offer directly to a Home Assistant `todo.*` shopping list.
- **Loyalty & Coupons**: Full-brightness cashier-ready QR codes, Lidl Plus coupon activation, and PENNY eBon receipts.
