import { html, nothing, type TemplateResult } from "lit";
import type { CatalogOffer, StoreMeta, WatchlistItem } from "../types";
import { type FlipbookCallbacks, renderOfferTile } from "./flipbook-view";

export interface GridFilterState {
  search: string;
  sortBy: "discount" | "price" | "store";
  onlyBonus: boolean;
  week: "all" | "current" | "next";
}

export function renderGridAndCompareView(
  offers: CatalogOffer[],
  watchlist: WatchlistItem[],
  storeMap: Map<string, StoreMeta>,
  watchedSet: Set<string>,
  filter: GridFilterState,
  onFilterChange: (patch: Partial<GridFilterState>) => void,
  cb: Pick<FlipbookCallbacks, "onSelectOffer" | "onAddToTodo" | "onToggleWatch">,
): TemplateResult {
  const q = filter.search.trim().toLowerCase();
  const filtered = offers.filter((o) => {
    if (filter.onlyBonus && !o.is_bonus) return false;
    if (filter.week === "current" && o.is_next_week) return false;
    if (filter.week === "next" && !o.is_next_week) return false;
    if (q) {
      const hay = `${o.title} ${o.brand} ${o.category} ${o.store_name}`.toLowerCase();
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (filter.sortBy === "price") {
      return (a.price ?? 9999) - (b.price ?? 9999);
    }
    if (filter.sortBy === "store") {
      return a.store_name.localeCompare(b.store_name);
    }
    return (b.discount_percent ?? 0) - (a.discount_percent ?? 0);
  });

  return html`
    <div class="gh-wrap">
      ${watchlist.length
        ? html`
            <div class="gh-card">
              <div style="font-weight:800;font-size:0.86rem;margin-bottom:8px;">
                ★ Watchlist Price Comparison
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${watchlist.map(
                  (w) => html`
                    <button
                      class="gh-pill"
                      @click=${() => onFilterChange({ search: w.query })}
                    >
                      <span>${w.query}</span>
                      <span class="gh-count">
                        ${w.best_price_display
                          ? `${w.best_price_display} @ ${w.best_store}`
                          : "No deal"}
                      </span>
                    </button>
                  `,
                )}
              </div>
            </div>
          `
        : nothing}

      <div class="gh-filters">
        <input
          class="gh-input"
          type="search"
          placeholder="Search offers (e.g. Butter, Milch, Kaffee)…"
          .value=${filter.search}
          @input=${(e: Event) =>
            onFilterChange({ search: (e.target as HTMLInputElement).value })}
        />
        <select
          class="gh-pill"
          .value=${filter.sortBy}
          @change=${(e: Event) =>
            onFilterChange({
              sortBy: (e.target as HTMLSelectElement).value as GridFilterState["sortBy"],
            })}
        >
          <option value="discount">Sort: Best Discount %</option>
          <option value="price">Sort: Lowest Price</option>
          <option value="store">Sort: Store</option>
        </select>
        <button
          class="gh-pill ${filter.onlyBonus ? "active" : ""}"
          @click=${() => onFilterChange({ onlyBonus: !filter.onlyBonus })}
        >
          App / Bonus Only
        </button>
      </div>

      ${filtered.length
        ? html`
            <div class="gh-grid">
              ${filtered.slice(0, 120).map((offer) =>
                renderOfferTile(offer, watchedSet, cb, storeMap.get(offer.provider)),
              )}
            </div>
          `
        : html`<div class="gh-card gh-empty">No matching offers found.</div>`}
    </div>
  `;
}
