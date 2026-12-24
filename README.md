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
[![Documentation](https://img.shields.io/badge/docs-Astro_Starlight-blue.svg?style=flat-square)](https://faserf.github.io/ha-grocery-deals/)
<!-- ha-marketplace:exclude-end -->

Unified Home Assistant Supermarket Hub & Simulated Digital Blätterkatalog for REWE, EDEKA/Netto, Lidl (+ Lidl Plus), ALDI Nord/Süd, Norma, and PENNY.

## 🧭 Quick Links

| | | | |
| :--- | :--- | :--- | :--- |
| [📖 Docs](https://faserf.github.io/ha-grocery-deals/) | [✨ Features](#-features) | [📦 Installation](#-installation) | [🐛 Issues](https://github.com/FaserF/ha-grocery-deals/issues) |
| [🏠 All HA Projects](https://fabiseitz.de/ha) | [🤝 Contributing](#-contributing) | [❤️ Support](#-support-this-project) | [📄 License](#-license) |
<!-- readme:header-end -->

<!-- readme:docs-start -->
## 📖 Website, Live Demo & Documentation

> Explore the website & interactive documentation at **[https://faserf.github.io/ha-grocery-deals/](https://faserf.github.io/ha-grocery-deals/)** — featuring full-text search, dark/light mode, configuration guides, and FAQ.

[🛡️ Security](https://faserf.github.io/ha-grocery-deals/security/)
<!-- readme:docs-end -->

<!-- readme:auto-start -->

## 🏗️ Architecture Overview

Unified Home Assistant Supermarket Hub & Simulated Digital Blätterkatalog for REWE, EDEKA/Netto, Lidl (+ Lidl Plus), ALDI Nord/Süd, Norma, and PENNY. (`v2.0.0-dev0`)

- **Type:** `ha-integration`
- **Repository:** `https://github.com/FaserF/ha-grocery-deals`
- **HA Domain:** `grocery_hub` (`cloud_polling`)
- **Detected CLI Flags:** 3 option(s)

## 📋 Prerequisites

- Home Assistant `2025.1.0+`
- HACS / Home Assistant Marketplace (recommended) or manual copy

## 🚀 Quickstart

1. Install via **Home Assistant Marketplace (fka HACS)** or copy `custom_components/grocery_hub` into your HA `/config/custom_components/`.
2. Restart Home Assistant.
3. Go to **Settings → Devices & Services → Add Integration** and select **Grocery Hub**.

## ⚙️ Configuration

| Key | Scope | Type | Description |
| :--- | :--- | :--- | :--- |
| `product_filters` | `config:hub, options:init` | `string/auto` | Watchlist keywords (comma-separated) |
| `update_interval` | `config:hub, options:init` | `string/auto` | Update interval (hours) |
| `show_in_sidebar` | `config:hub, options:init` | `string/auto` | Show Grocery Hub in sidebar |
| `auto_detect_providers` | `config:hub, options:init` | `string/auto` | Auto-include all connected stores |
| `default_todo_entity` | `config:hub, options:init` | `string/auto` | Default Shopping List (todo.*) |
| `zip_code` | `config:rewe` | `string/auto` | ZIP Code |
| `market_id` | `config:rewe, config:edeka, config:norma` | `string/auto` | Market ID (optional) |
| `card_number` | `config:rewe, config:edeka, config:lidl, config:norma, options:init` | `string/auto` | Loyalty / Bonus Card Number (optional) |
| `is_netto` | `config:edeka` | `string/auto` | Netto Marken-Discount market |
| `country` | `config:lidl` | `string/auto` | Country code (e.g. DE, AT, CH) |
| `store_key` | `config:lidl` | `string/auto` | Store Key |
| `refresh_token` | `config:lidl` | `string/auto` | Lidl Plus Refresh Token (optional) |
| `region` | `config:aldi` | `string/auto` | ALDI Region (sued / nord) |
| `rewe_id` | `config:penny` | `string/auto` | REWE/PENNY Account ID (optional) |
| `privacy_accepted` | `config:privacy` | `string/auto` | I understand and accept this data processing |
| `sentinel_issues_opt_in` | `config:privacy` | `string/auto` | Optional: Share redacted error & diagnostic reports via HA Sentinel |
| `sentinel_analytics_opt_in` | `config:privacy` | `string/auto` | Optional: Share anonymous usage counters via HA Sentinel |
| `sync_receipts_to_finance_hub` | `options:init` | `option` | Auto-sync receipts to Finance Hub |
| `default_view_mode` | `options:init` | `option` | Default catalog view (flipbook / grid) |
| `offers_per_page` | `options:init` | `option` | Offers per flyer page (4–12) |
| `legacy_cleanup_mode` | `options:init` | `option` | Legacy entry cleanup (remove / disable / keep) |
| `remove_legacy_marketplace_repos` | `options:init` | `option` | Auto-remove legacy repos from HA Marketplace |
| `auto_activate_coupons` | `options:init` | `option` | Auto-activate Lidl Plus coupons |

## 🔌 Services & Endpoints

**Home Assistant Services:** `grocery_hub.activate_coupon`, `grocery_hub.refresh_all`

## 🔗 Automatic FaserF Ecosystem Connectors

| Connector | Protocol | Integration |
| :--- | :--- | :--- |
| **Home Assistant Supervisor / Core** | `native` | Standardized `faserf-ha-templates` / `faserf-addon-sdk` lifecycle & repairs |

## 🛠️ Troubleshooting

- `cannot_connect`: Failed to connect. Please check host, network, or service availability.
- `invalid_auth`: Invalid authentication credentials.
- `invalid_url`: Invalid URL format.
- `no_results`: No matching results found. Please adjust your search.
- `privacy_required`: Please confirm the data processing notice to continue.
- `timeout`: Connection timed out. Please try again.
- `unknown`: Unexpected error occurred.

<!-- readme:auto-end -->

<!-- readme:install-start -->
<!-- ha-marketplace:exclude-start -->
## 📦 Installation

### Home Assistant Marketplace (fka HACS) (Recommended)

1. Open **Home Assistant Marketplace** (or **HACS**) in Home Assistant.
2. Search for **ha-grocery-deals** (or add `https://github.com/FaserF/ha-grocery-deals` as a custom repository).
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
