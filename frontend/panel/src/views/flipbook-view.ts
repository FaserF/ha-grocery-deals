import { html, nothing, type TemplateResult } from "lit";
import {
  type CatalogOffer,
  FALLBACK_IMG_SVG,
  type FlyerPage,
  type StoreMeta,
  proxyImageUrl,
  splitPriceParts,
} from "../types";

export interface FlipbookCallbacks {
  onPageChange: (pageIndex: number) => void;
  onSelectOffer: (offer: CatalogOffer) => void;
  onAddToTodo: (offer: CatalogOffer) => void;
  onToggleWatch: (offer: CatalogOffer) => void;
}

export function handleOfferImageError(ev: Event, originalUrl: string): void {
  const img = ev.currentTarget as HTMLImageElement | null;
  if (!img) return;
  const stage = img.dataset.fallbackStage || "0";
  if (stage === "0" && originalUrl && originalUrl.startsWith("https://")) {
    img.dataset.fallbackStage = "1";
    img.src = proxyImageUrl(originalUrl);
    return;
  }
  img.dataset.fallbackStage = "2";
  img.src = FALLBACK_IMG_SVG;
}

export function renderOfferTile(
  offer: CatalogOffer,
  watchedSet: Set<string>,
  cb: Pick<FlipbookCallbacks, "onSelectOffer" | "onAddToTodo" | "onToggleWatch">,
  storeMeta?: StoreMeta,
): TemplateResult {
  const parts = splitPriceParts(offer.price_display);
  const isWatched = watchedSet.has(offer.title.toLowerCase());
  const style = storeMeta
    ? `--gh-badge-bg:${storeMeta.badge_bg};--gh-badge-fg:${storeMeta.badge_fg};--gh-price-bg:${storeMeta.price_bg};--gh-price-fg:${storeMeta.price_fg};`
    : "";
  return html`
    <article
      class="gh-tile"
      style=${style}
      @click=${() => cb.onSelectOffer(offer)}
      @keydown=${(e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          cb.onSelectOffer(offer);
        }
      }}
      role="button"
      tabindex="0"
      aria-label=${`${offer.title}, ${offer.price_display}`}
    >
      ${offer.discount_badge
        ? html`<span class="gh-badge">${offer.discount_badge}</span>`
        : offer.is_bonus
          ? html`<span class="gh-badge">APP</span>`
          : nothing}
      <div class="gh-img-box">
        <img
          src=${offer.image_url || FALLBACK_IMG_SVG}
          alt=${offer.title}
          loading="lazy"
          referrerpolicy="no-referrer"
          @error=${(e: Event) => handleOfferImageError(e, offer.image_url)}
        />
      </div>
      <div>
        <div class="gh-tile-title">${offer.title}</div>
        <div class="gh-tile-sub">${offer.base_price || offer.brand || offer.store_name}</div>
      </div>
      <div class="gh-price-row">
        <div>
          ${offer.old_price_display
            ? html`<div class="gh-old-price">${offer.old_price_display}</div>`
            : nothing}
          <div class="gh-price-tag">
            <span class="gh-price-eu">${parts.euros}</span>
            ${parts.cents
              ? html`<span class="gh-price-ct">,${parts.cents} ${parts.currency}</span>`
              : nothing}
          </div>
        </div>
        <div class="gh-quick-actions" @click=${(e: Event) => e.stopPropagation()}>
          <button
            type="button"
            class="gh-icon-btn ${isWatched ? "watched" : ""}"
            title="Watchlist"
            aria-label=${isWatched ? `Remove ${offer.title} from watchlist` : `Add ${offer.title} to watchlist`}
            aria-pressed=${isWatched ? "true" : "false"}
            @click=${() => cb.onToggleWatch(offer)}
          >
            ${isWatched ? "★" : "☆"}
          </button>
          <button
            type="button"
            class="gh-icon-btn"
            title="Add to Shopping List"
            aria-label=${`Add ${offer.title} to shopping list`}
            @click=${() => cb.onAddToTodo(offer)}
          >
            +
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderFlipbookView(
  pages: FlyerPage[],
  pageIndex: number,
  twoUp: boolean,
  storeMap: Map<string, StoreMeta>,
  watchedSet: Set<string>,
  cb: FlipbookCallbacks,
): TemplateResult {
  if (!pages.length) {
    return html`
      <div class="gh-card gh-empty">
        No flyer offers available yet. Connect a supermarket in <b>Config</b> or press <b>Refresh</b>.
      </div>
    `;
  }

  const safeIdx = Math.max(0, Math.min(pageIndex, pages.length - 1));
  const step = twoUp ? 2 : 1;
  const visible = twoUp ? pages.slice(safeIdx, safeIdx + 2) : [pages[safeIdx]];
  const activePage = visible[0];
  const activePageMeta = storeMap.get(activePage.store);
  const multiStore = new Set(pages.map((p) => p.store)).size > 1;
  const chapters: Array<{ label: string; firstIdx: number; store: string; color: string }> = [];
  const seen = new Set<string>();
  pages.forEach((p, idx) => {
    const key = `${p.store}:${p.category}`;
    if (!seen.has(key)) {
      seen.add(key);
      const pm = storeMap.get(p.store);
      chapters.push({
        label: multiStore ? `${pm?.name || p.store} · ${p.category}` : p.category,
        firstIdx: idx,
        store: p.store,
        color: pm?.primary || "var(--accent)",
      });
    }
  });
  const prevDisabled = safeIdx <= 0;
  const nextDisabled = safeIdx + step >= pages.length;

  return html`
    <div class="gh-flyer-shell">
      <div class="gh-chapters">
        ${chapters.map(
          (ch) => {
            const isActive =
              activePage.store === ch.store &&
              activePage.category === ch.label.replace(/^.*·\s*/, "");
            return html`
              <button
                type="button"
                aria-pressed=${isActive ? "true" : "false"}
                class="gh-chapter ${isActive ? "active" : ""}"
                style=${activePage.store === ch.store ? `--gh-store-primary:${activePageMeta?.primary || ch.color};` : ""}
                @click=${() => cb.onPageChange(ch.firstIdx)}
              >
                ${ch.label}
              </button>
            `;
          },
        )}
      </div>

      <div class="gh-spread ${twoUp && visible.length > 1 ? "two-up" : ""}">
        ${visible.map((page, visIdx) => {
          const meta = storeMap.get(page.store);
          const headStyle = meta
            ? `--gh-store-primary:${meta.primary};--gh-store-accent:${meta.accent};`
            : "";
          return html`
            <section class="gh-page" style=${headStyle}>
              <header class="gh-page-head">
                <div>
                  <div class="gh-page-brand">${meta?.name || page.store}</div>
                  <div class="gh-page-cat">${page.category}</div>
                </div>
                <div class="gh-page-cat">
                  ${meta?.valid_until ? `Gültig bis ${meta.valid_until}` : "Wochenangebote"}
                </div>
              </header>
              <div class="gh-page-grid">
                ${page.items.map((item) =>
                  renderOfferTile(item, watchedSet, cb, storeMap.get(item.provider)),
                )}
              </div>
              <footer class="gh-page-foot">
                <span>${meta?.name || page.store} Digital Prospekt</span>
                <span>Seite ${safeIdx + visIdx + 1} / ${pages.length}</span>
              </footer>
            </section>
          `;
        })}
      </div>

      <div class="gh-nav-bar">
        <button
          class="gh-nav-btn"
          ?disabled=${prevDisabled}
          @click=${() => cb.onPageChange(Math.max(0, safeIdx - step))}
        >
          ← Zurück
        </button>
        <input
          class="gh-scrubber"
          type="range"
          aria-label="Flyer page selector"
          min="0"
          max=${Math.max(0, pages.length - 1)}
          .value=${String(safeIdx)}
          @input=${(e: Event) => {
            const val = Number((e.target as HTMLInputElement).value);
            cb.onPageChange(val);
          }}
        />
        <span style="font-size:0.8rem;font-weight:700;">
          ${visible.length > 1
            ? `${safeIdx + 1}–${safeIdx + visible.length} / ${pages.length}`
            : `${safeIdx + 1} / ${pages.length}`}
        </span>
        <button
          class="gh-nav-btn"
          ?disabled=${nextDisabled}
          @click=${() => cb.onPageChange(Math.min(pages.length - 1, safeIdx + step))}
        >
          Weiter →
        </button>
      </div>
    </div>
  `;
}
