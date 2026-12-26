import { html, nothing, type TemplateResult } from "lit";
import {
  type CatalogOffer,
  type CatalogPayload,
  FALLBACK_IMG_SVG,
  type FlyerPage,
  type StoreMeta,
} from "../types";
import {
  type FlipbookCallbacks,
  handleOfferImageError,
  renderFlipbookView,
} from "./flipbook-view";
import { type GridFilterState, renderGridAndCompareView } from "./grid-view";

export interface CatalogViewProps {
  payload: CatalogPayload | null;
  selectedStore: string;
  mode: "flipbook" | "grid";
  pageIndex: number;
  twoUp: boolean;
  filter: GridFilterState;
  loading: boolean;
  onSelectStore: (storeId: string) => void;
  onModeChange: (mode: "flipbook" | "grid") => void;
  onFilterChange: (patch: Partial<GridFilterState>) => void;
  onRefresh: () => void;
  cb: FlipbookCallbacks;
}

export function renderCatalogView(props: CatalogViewProps): TemplateResult {
  const { payload, selectedStore, mode, pageIndex, twoUp, filter, loading, cb } = props;
  if (!payload && loading) {
    return html`<div class="gh-card gh-empty">Loading digital Flyer Catalog…</div>`;
  }
  const stores = payload?.stores || [];
  const storeMap = new Map<string, StoreMeta>(stores.map((s) => [s.id, s]));
  const watchedSet = new Set(
    (payload?.product_filters || []).map((f) => f.trim().toLowerCase()),
  );
  const allOffers = payload?.offers || [];
  const activeOffers =
    selectedStore === "all"
      ? allOffers
      : allOffers.filter((o) => o.provider === selectedStore);

  let activePages: FlyerPage[] = [];
  if (payload?.pages_by_store) {
    if (selectedStore === "all") {
      Object.values(payload.pages_by_store).forEach((list) => {
        activePages = activePages.concat(list);
      });
    } else {
      activePages = payload.pages_by_store[selectedStore] || [];
    }
  }
  const activeMeta = selectedStore !== "all" ? storeMap.get(selectedStore) : undefined;

  return html`
    <div class="gh-wrap">
      <div class="gh-toolbar">
        <div class="gh-seg" role="tablist" aria-label="Catalog view mode">
          <button
            type="button"
            role="tab"
            aria-selected=${mode === "flipbook" ? "true" : "false"}
            class=${mode === "flipbook" ? "active" : ""}
            @click=${() => props.onModeChange("flipbook")}
          >
            📖 Flyer Catalog
          </button>
          <button
            type="button"
            role="tab"
            aria-selected=${mode === "grid" ? "true" : "false"}
            class=${mode === "grid" ? "active" : ""}
            @click=${() => props.onModeChange("grid")}
          >
            ⊞ Grid & Compare
          </button>
        </div>
        <div class="gh-toolbar-actions">
          ${activeMeta?.prospekt_url
            ? html`
                <a
                  class="gh-ext-btn"
                  href=${activeMeta.prospekt_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ↗ Official Flyer
                </a>
              `
            : nothing}
          <button class="gh-pill" ?disabled=${loading} @click=${props.onRefresh}>
            ${loading ? "Refreshing…" : "↻ Refresh"}
          </button>
        </div>
      </div>

      <div class="gh-store-strip" role="group" aria-label="Filter by supermarket">
        <button
          type="button"
          aria-pressed=${selectedStore === "all" ? "true" : "false"}
          class="gh-pill ${selectedStore === "all" ? "active" : ""}"
          @click=${() => props.onSelectStore("all")}
        >
          All Stores <span class="gh-count">${allOffers.length}</span>
        </button>
        ${stores.map(
          (s) => html`
            <button
              type="button"
              aria-pressed=${selectedStore === s.id ? "true" : "false"}
              class="gh-pill ${selectedStore === s.id ? "active" : ""}"
              style="--gh-store-primary:${s.primary};"
              @click=${() => props.onSelectStore(s.id)}
            >
              <span class="gh-dot" style="background:${s.primary};"></span>
              ${s.name}
              <span class="gh-count">${s.offer_count}</span>
            </button>
          `,
        )}
      </div>

      ${mode === "flipbook"
        ? renderFlipbookView(activePages, pageIndex, twoUp, storeMap, watchedSet, cb)
        : renderGridAndCompareView(
            activeOffers,
            payload?.watchlist || [],
            storeMap,
            watchedSet,
            filter,
            props.onFilterChange,
            cb,
          )}
    </div>
  `;
}

export function renderOfferModal(
  offer: CatalogOffer | null,
  allOffers: CatalogOffer[],
  todoEntities: Array<{ entity_id: string; name: string }>,
  defaultTodo: string,
  onClose: () => void,
  onAddToTodo: (offer: CatalogOffer, todoEntity: string) => void,
  onToggleWatch: (offer: CatalogOffer) => void,
): TemplateResult | typeof nothing {
  if (!offer) return nothing;
  const firstWord = offer.title.split(/\s+/)[0]?.toLowerCase() || "";
  const similar = firstWord.length >= 3
    ? allOffers
        .filter((o) => o.id !== offer.id && o.title.toLowerCase().includes(firstWord))
        .slice(0, 4)
    : [];
  const targetTodo = defaultTodo || todoEntities[0]?.entity_id || "todo.shopping_list";

  return html`
    <div class="gh-modal-backdrop" @click=${onClose}>
      <div
        class="gh-modal"
        role="dialog"
        aria-modal="true"
        aria-label=${offer.title}
        @click=${(e: Event) => e.stopPropagation()}
      >
        <div class="gh-modal-head">
          <div>
            <div class="gh-modal-meta">
              ${offer.store_name} · ${offer.category}
            </div>
            <h3 class="gh-modal-title">${offer.title}</h3>
          </div>
          <button
            type="button"
            class="gh-icon-btn"
            aria-label="Close offer details"
            @click=${onClose}
          >✕</button>
        </div>
        <div class="gh-modal-img-wrap">
          <img
            src=${offer.image_url || FALLBACK_IMG_SVG}
            alt=${offer.title}
            referrerpolicy="no-referrer"
            @error=${(e: Event) => handleOfferImageError(e, offer.image_url)}
          />
        </div>
        <div class="gh-modal-price-row">
          <div>
            <span class="gh-modal-price">${offer.price_display}</span>
            ${offer.old_price_display
              ? html`<span class="gh-old-price" style="margin-left:8px;">${offer.old_price_display}</span>`
              : nothing}
            ${offer.discount_badge
              ? html`<span class="gh-discount-badge">${offer.discount_badge}</span>`
              : nothing}
          </div>
          <div class="gh-modal-base-price">${offer.base_price}</div>
        </div>
        <div class="gh-modal-actions">
          <button type="button" class="gh-pill active" @click=${() => onAddToTodo(offer, targetTodo)}>
            + Add to Shopping List
          </button>
          <button type="button" class="gh-pill" @click=${() => onToggleWatch(offer)}>
            ★ Toggle Watchlist
          </button>
          ${offer.prospekt_url
            ? html`
                <a class="gh-ext-btn" href=${offer.prospekt_url} target="_blank" rel="noopener noreferrer">
                  ↗ Prospekt
                </a>
              `
            : nothing}
        </div>
        ${similar.length
          ? html`
              <div class="gh-modal-similar">
                <div class="gh-modal-similar-head">
                  Similar Deals at Other Stores
                </div>
                ${similar.map(
                  (s) => html`
                    <div class="gh-modal-similar-row">
                      <span>${s.store_name}: ${s.title}</span>
                      <b>${s.price_display}</b>
                    </div>
                  `,
                )}
              </div>
            `
          : nothing}
      </div>
    </div>
  `;
}
