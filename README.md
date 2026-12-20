<!-- readme:header-start -->
<!-- ha-marketplace:exclude-start -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=03a9f4&height=200&section=header&text=Grocery%20Hub&fontSize=44&fontColor=ffffff&fontAlignY=40&desc=Unified%20Home%20Assistant%20Supermarket%20Hub%20%26%20Simulated%20Digital%20Bl%C3%A4tterkatalog%20for%20REWE%2C%20EDE...&descAlignY=68&descSize=18" alt="Grocery Hub Banner" width="100%">
</p>
<!-- ha-marketplace:exclude-end -->

# Grocery Hub

<!-- ha-marketplace:exclude-start -->
[![CI](https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml/badge.svg)](https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml)
[![Downloads (Current release)](https://img.shields.io/github/downloads/FaserF/ha-grocery-deals/latest/grocery_hub.zip?label=Downloads%20(Current%20release)&style=flat-square)](https://github.com/FaserF/ha-grocery-deals/releases)
[![GitHub Release](https://img.shields.io/github/v/release/FaserF/ha-grocery-deals?style=flat-square)](https://github.com/FaserF/ha-grocery-deals/releases)
[![License](https://img.shields.io/github/license/FaserF/ha-grocery-deals.svg?style=flat-square)](LICENSE)
[![Home Assistant Marketplace (fka HACS)](https://img.shields.io/badge/HA-Marketplace-blue.svg?style=flat-square)](https://my.home-assistant.io/redirect/marketplace_repository/?repository=FaserF/ha-grocery-deals&category=integration)
[![Add to Home Assistant](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=grocery_hub)
[![Documentation](https://img.shields.io/badge/docs-Astro_Starlight-blue.svg?style=flat-square)](https://faserf.github.io/ha-grocery-hub/)
<!-- ha-marketplace:exclude-end -->

Unified Home Assistant Supermarket Hub & Simulated Digital Blätterkatalog for REWE, EDEKA/Netto, Lidl (+ Lidl Plus), ALDI Nord/Süd, Norma, and PENNY.

## 🧭 Quick Links

| | | | |
| :--- | :--- | :--- | :--- |
| [📖 Docs](https://faserf.github.io/ha-grocery-hub/) | [✨ Features](#-features) | [📦 Installation](#-installation) | [🐛 Issues](https://github.com/FaserF/ha-grocery-deals/issues) |
| [🏠 All HA Projects](https://fabiseitz.de/ha) | [🤝 Contributing](#-contributing) | [❤️ Support](#-support-this-project) | [📄 License](#-license) |
<!-- readme:header-end -->

<!-- readme:docs-start -->
## 📖 Documentation & Guides

> Browse the interactive documentation UI at **[https://faserf.github.io/ha-grocery-hub/](https://faserf.github.io/ha-grocery-hub/)** — featuring full-text search, dark/light mode, configuration guides, and FAQ.

[🛡️ Security](https://faserf.github.io/ha-grocery-hub/security/)
<!-- readme:docs-end -->

<!-- readme:custom-start -->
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
<!-- readme:custom-end -->

<!-- readme:install-start -->
<!-- ha-marketplace:exclude-start -->
## 📦 Installation

### Home Assistant Marketplace (fka HACS) (Recommended)

1. Open **Home Assistant Marketplace** (or **HACS**) in Home Assistant.
2. Search for **ha-grocery-hub** (or add `https://github.com/FaserF/ha-grocery-deals` as a custom repository).
3. Download the integration and restart Home Assistant.
4. Add the integration via **Settings → Devices & Services → Add Integration** (`grocery_hub`).

> 💡 **Browse all FaserF Home Assistant integrations & add-ons:** [https://fabiseitz.de/ha](https://fabiseitz.de/ha)

<!-- ha-marketplace:exclude-end -->
<!-- readme:install-end -->

<!-- readme:support-start -->
## ❤️ Support This Project

> I maintain this project in my **free time** — bug hunting, new features, and testing on real hardware. Every donation helps keep open-source projects independent and 100% free.

<div align="center">

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor%20on-GitHub-%23EA4AAA?style=for-the-badge&logo=github-sponsors&logoColor=white)](https://github.com/sponsors/FaserF)&nbsp;&nbsp;
[![PayPal](https://img.shields.io/badge/Donate%20via-PayPal-%2300457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/FaserF)

</div>

More sponsorship options: [https://github.com/sponsors/FaserF](https://github.com/sponsors/FaserF)
<!-- readme:support-end -->

<!-- readme:footer-start -->
## 🤖 Autonomous Agent Commands

Interact with `faserf-hermes-agent[bot]` in issues and pull requests:

- `@faserf-hermes-agent review` — Request an on-demand automated code review.
- `@faserf-hermes-agent resolve` — Request autonomous investigation and bugfix PR generation.
- `@faserf-hermes-agent help` — Display supported commands and capabilities.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome via the [issues page](https://github.com/FaserF/ha-grocery-deals/issues).

## 📄 License

Distributed under the [MIT License](LICENSE).
<!-- readme:footer-end -->
