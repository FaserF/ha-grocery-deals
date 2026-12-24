# AI Agent Reference for ha-grocery-deals

---

## Token Efficiency Rules (CRITICAL — Read First)

1. Output minimal prose. Bullet points only.
2. Short change summaries only (<=5 bullet points).
3. No repeating file content.
4. Targeted file reads only.
5. Suppress test output noise.

---

## Codebase Architecture

| Area | Path |
|---|---|
| Integration Entry | `custom_components/grocery_deals/__init__.py` |
| Coordinator | `custom_components/grocery_deals/coordinator.py` |
| Config & Options Flow | `custom_components/grocery_deals/config_flow.py` |
| Constants | `custom_components/grocery_deals/const.py` |
| Sensor Platform | `custom_components/grocery_deals/sensor.py` |
| Tests | `tests/` |

---

## CLI Commands

| Task | Command | Dir |
|---|---|---|
| Run tests | `pytest` | Root |
| Ruff linter | `ruff check . --fix` | Root |
| Ruff formatter | `ruff format .` | Root |
| mypy linter | `mypy .` | Root |
---

<!-- faserf-agents-tooling-v10 -->

## Tooling, MCPHub & Template-First Centralization (`v10`)

* **Local `gh` CLI First:** Always use local `gh` CLI subcommands (`gh pr`, `gh issue`, `gh run`, `gh workflow`, `gh release`, `gh repo`) with `--json` / `--jq` for GitHub operations (`gh api` only when no subcommand exists).
* **MCPHub MCP for External Integrations:** Route external tool and service calls (Home Assistant, ADB, Playwright, docs, search, external APIs) exclusively through MCPHub (`$MCPHUB_URL` with `Authorization: Bearer $MCPHUB_TOKEN`). Do not spawn duplicate local MCP servers or hardcode credentials.
* **Template-First (`FaserF/repo-template` SSoT):** Centralize reusable CI workflows (`reusable-*.yml@v10`), design tokens (`@faserf/tokens@10`), UI kits (`@faserf/*`), SDKs (`faserf-*`), and resilient HTTP clients in [`FaserF/repo-template`](https://github.com/FaserF/repo-template). If a shared capability is missing there, implement it in `FaserF/repo-template` first — **push directly to `main` when acting as repository owner (`FaserF`), or open a focused Pull Request for everyone else** — and run guided `/grill-me` playbooks via `prompts/` (`python3 scripts/run_prompt.py`).
