<!-- readme:header-start -->
<!-- ha-marketplace:exclude-start -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=03a9f4&height=200&section=header&text=Grocery%20Deals&fontSize=44&fontColor=ffffff&fontAlignY=40&desc=Compare%20deals%20%26%20track%20discounts%20across%20REWE%2C%20Lidl%2C%20EDEKA%2C%20ALDI%20and%20Norma%20integration%20-...&descAlignY=68&descSize=18" alt="Grocery Deals Banner" width="100%">
</p>
<!-- ha-marketplace:exclude-end -->

# Grocery Deals

<!-- ha-marketplace:exclude-start -->
[![CI](https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml/badge.svg)](https://github.com/FaserF/ha-grocery-deals/actions/workflows/ci.yml)
[![Downloads (Current release)](https://img.shields.io/github/downloads/FaserF/ha-grocery-deals/latest/grocery_deals.zip?label=Downloads%20(Current%20release)&style=flat-square)](https://github.com/FaserF/ha-grocery-deals/releases)
[![GitHub Release](https://img.shields.io/github/v/release/FaserF/ha-grocery-deals?style=flat-square)](https://github.com/FaserF/ha-grocery-deals/releases)
[![License](https://img.shields.io/github/license/FaserF/ha-grocery-deals.svg?style=flat-square)](LICENSE)
[![Home Assistant Marketplace (fka HACS)](https://img.shields.io/badge/HA-Marketplace-blue.svg?style=flat-square)](https://my.home-assistant.io/redirect/marketplace_repository/?repository=FaserF/ha-grocery-deals&category=integration)
[![Add to Home Assistant](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=grocery_deals)
[![Documentation](https://img.shields.io/badge/docs-Astro_Starlight-blue.svg?style=flat-square)](https://faserf.github.io/ha-grocery-deals/)
<!-- ha-marketplace:exclude-end -->

Compare deals & track discounts across REWE, Lidl, EDEKA, ALDI and Norma integration - all in one Home Assistant integration.

## 🧭 Quick Links

| | | | |
| :--- | :--- | :--- | :--- |
| [📖 Docs](https://faserf.github.io/ha-grocery-deals/) | [✨ Features](#-features) | [📦 Installation](#-installation) | [🐛 Issues](https://github.com/FaserF/ha-grocery-deals/issues) |
| [🏠 All HA Projects](https://fabiseitz.de/ha) | [🤝 Contributing](#-contributing) | [❤️ Support](#-support-this-project) | [📄 License](#-license) |
<!-- readme:header-end -->

<!-- readme:docs-start -->
## 📖 Documentation & Guides

> Browse the interactive documentation UI at **[https://faserf.github.io/ha-grocery-deals/](https://faserf.github.io/ha-grocery-deals/)** — featuring full-text search, dark/light mode, configuration guides, and FAQ.

[🛡️ Security](https://faserf.github.io/ha-grocery-deals/security/)
<!-- readme:docs-end -->

<!-- readme:custom-start -->
---

## 🧭 Quick Links

| | | | |
| :--- | :--- | :--- | :--- |
| [✨ Features](#-features) | [🛒 Supported Supermarkets](#-supported-supermarkets) | [📦 Installation](#-installation) | [⚙️ Configuration](#-configuration) |
| [🛠️ Options Flow](#-options-flow) | [❤️ Sponsors](#-support-this-project) | [📄 License](#-license) | |

---

## 🛒 Supported Supermarkets

> [!IMPORTANT]
> **Requirement**: You must have **at least two** of the following supermarket integrations installed and configured in Home Assistant so Grocery Deals can compare prices and find the cheapest store:

| Supermarket | Integration & Repository | Features Provided |
| :--- | :--- | :--- |
| 🔴 **REWE** | [**ha-rewe**](https://github.com/FaserF/ha-rewe) | Weekly offers, REWE Bonus coupons, recalls |
| 🟡 **EDEKA** | [**ha-edeka**](https://github.com/FaserF/ha-edeka) | Regional market offers & discounts |
| 🔵 **Lidl** | [**ha-lidl**](https://github.com/FaserF/ha-lidl) | Weekly offers, Lidl Plus coupons, digital receipts |
| ⚪ **ALDI** | [**ha-aldi**](https://github.com/FaserF/ha-aldi) | ALDI Süd / ALDI Nord weekly flyers & deals |
| 🔴 **Norma** | [**ha-norma**](https://github.com/FaserF/ha-norma) | Weekly store discounts & promotional brochures |

> [!NOTE]
> **PENNY (`ha-penny`)**: Detected in setup/options flows with an advisory notice. Since PENNY has no structured REST API for weekly offers (brochure reader only), it is ignored by Grocery Deals for product price aggregation.

---

## ✨ Features

- **🔍 Custom Keyword Filtering**:
  - Configure any list of search terms (e.g. `Monster Energy`, `Butter`, `Kaffee`, `Gurke`).
  - For each keyword, a dedicated sensor is generated:
    - **State**: Current best price & store (e.g., `0,88 € (Lidl)`) or `Nicht im Angebot`.
    - **Attributes**:
      - `on_sale`: `True` / `False`
      - `best_price`: Lowest price found across all markets
      - `best_store`: Name of the market offering the best price
      - `on_sale_stores`: List of all markets where the item is currently on sale
      - `all_prices`: Complete price breakdown grouped by supermarket
      - `offers`: All matching offer details with images, validity dates, base prices, and pack sizes.
- **🚀 Dynamic Auto-Discovery**:
  - Automatically discovers when 2 or more supermarket integrations are set up on your Home Assistant.
  - Zero-touch prompt to enable the aggregator hub.
- **📊 Hub Overview Sensor**:
  - Shows the total count of active deals across all your keywords and lists which stores are connected.
- **⚡ Zero Additional API Load**:
  - Seamlessly re-uses the cached coordinator data from your installed supermarket integrations without spamming external supermarket APIs.

---

## ❤️ Support This Project

> I maintain this integration in my **free time alongside my regular job**.
>
> **This project is and will always remain 100% free.**
>
> Donations are completely voluntary — but they help me stay motivated and dedicate more time to maintaining open-source tools!

<div align="center">


</div>

---

## 🔌 Recommended Hardware & Ecosystem Links

| Device / Service | Integration Use Case | Link |
| :--- | :--- | :--- |
| **Home Assistant Green & Offizielle Smart-Home-Hardware** | Empfohlene Hardware-Basis für lokale Home Assistant Integrationen | [Offizielle Geräte-Seite →](https://fabiseitz.de/go/ha-hardware) |
| **Home Assistant Connect ZBT-1 (Zigbee / Thread)** | Lokales Zigbee2MQTT, ZHA & Matter-over-Thread Funknetz | [Offizielle Geräte-Seite →](https://fabiseitz.de/go/ha-zigbee) |

---

<!-- ha-marketplace:exclude-start -->
## 📦 Installation

### Home Assistant Marketplace (fka HACS) (Recommended)

1. Open **Home Assistant Marketplace (fka HACS)** in Home Assistant.
2. Click on the three dots in the top right corner and select **Custom repositories**.
3. Add `FaserF/ha-grocery-deals` with category **Integration**.
4. Search for **Grocery Deals**.
5. Click **Download** and restart Home Assistant.

### Manual Installation

1. Download `grocery_deals.zip` from the latest release.
2. Extract into `<config>/custom_components/grocery_deals/`.
3. Restart Home Assistant.

---
<!-- ha-marketplace:exclude-end -->

## ⚙️ Configuration & Options

1. Go to **Settings > Devices & Services > Add Integration**.
2. Search for **Grocery Deals**.
3. The setup screen will show you which supermarket integrations were detected and which ones you can optionally install from GitHub.
4. Enter your desired search filter keywords.
5. Done! You can modify or add new filter keywords anytime via the **Configure** (Options) button.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
<!-- readme:custom-end -->

<!-- readme:install-start -->
<!-- ha-marketplace:exclude-start -->
## 📦 Installation

### Home Assistant Marketplace (fka HACS) (Recommended)

1. Open **Home Assistant Marketplace** (or **HACS**) in Home Assistant.
2. Search for **ha-grocery-deals** (or add `https://github.com/FaserF/ha-grocery-deals` as a custom repository).
3. Download the integration and restart Home Assistant.
4. Add the integration via **Settings → Devices & Services → Add Integration** (`grocery_deals`).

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

More sponsorship options: [https://fabiseitz.de/sponsor.html](https://fabiseitz.de/sponsor.html)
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
