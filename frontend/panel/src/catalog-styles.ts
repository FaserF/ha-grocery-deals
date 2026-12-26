import { css } from "lit";

export const groceryHubStyles = css`
  .gh-wrap { display: flex; flex-direction: column; gap: var(--space-3, 12px); padding-bottom: 18px; }
  .gh-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
  .gh-toolbar-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .gh-store-strip { display: flex; gap: 8px; overflow-x: auto; padding: 2px 0 6px; scrollbar-width: thin; }
  .gh-pill {
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    border-radius: var(--radius-full, 999px);
    padding: 6px 13px;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    transition: transform 140ms ease, background 140ms ease, border-color 140ms ease;
  }
  .gh-pill:hover { transform: translateY(-1px); border-color: var(--accent); }
  .gh-pill.active {
    background: var(--gh-store-primary, var(--accent));
    color: var(--accent-ink, var(--surface));
    border-color: transparent;
  }
  .gh-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; background: var(--gh-store-primary, var(--accent)); }
  .gh-count { opacity: 0.8; font-weight: 600; font-size: 0.74rem; font-variant-numeric: tabular-nums; }
  .gh-seg {
    display: inline-flex;
    border-radius: var(--radius-full, 999px);
    padding: 3px;
    background: var(--surface-2, var(--surface));
    border: 1px solid var(--line);
  }
  .gh-seg button {
    border: 0;
    background: transparent;
    color: var(--ink);
    padding: 5px 12px;
    border-radius: var(--radius-full, 999px);
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
  }
  .gh-seg button.active { background: var(--accent); color: var(--accent-ink, var(--surface)); }
  .gh-ext-btn {
    text-decoration: none;
    font-size: 0.78rem;
    font-weight: 700;
    padding: 6px 11px;
    border-radius: var(--radius-full, 999px);
    border: 1px solid var(--line);
    color: var(--ink);
    background: var(--surface-2, var(--surface));
  }

  /* Insights & KPIs */
  .gh-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
    grid-auto-rows: 1fr;
    gap: var(--space-3, 12px);
    align-items: stretch;
  }
  .gh-kpi-grid > *, .gh-kpi-grid .ha-bento-card {
    height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .gh-split-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-3, 12px);
  }
  .gh-section-title {
    margin: 0 0 var(--space-2, 8px);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* Simulated Flyer Catalog */
  .gh-flyer-shell { display: flex; flex-direction: column; gap: 10px; }
  .gh-chapters { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
  .gh-chapter {
    border: 1px solid var(--line);
    border-radius: var(--radius-sm, 8px);
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 700;
    cursor: pointer;
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    white-space: nowrap;
  }
  .gh-chapter.active {
    background: var(--gh-store-primary, var(--accent));
    border-color: transparent;
    color: var(--accent-ink, var(--surface));
  }
  .gh-spread {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
    perspective: 1400px;
    transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
  }
  @media (min-width: 960px) { .gh-spread.two-up { grid-template-columns: 1fr 1fr; } }
  .gh-page {
    background: var(--surface);
    color: var(--ink);
    border-radius: var(--radius-lg, 14px);
    border: 1px solid var(--line);
    overflow: hidden;
    box-shadow: var(--shadow-md, 0 12px 32px color-mix(in srgb, var(--ink) 12%, transparent));
    display: flex;
    flex-direction: column;
    min-height: 460px;
  }
  .gh-page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    color: var(--accent-ink, var(--surface));
    background: var(--gh-store-primary, var(--accent));
    border-bottom: 4px solid var(--gh-store-accent, var(--warn));
  }
  .gh-page-brand { font-size: 1.05rem; font-weight: 900; letter-spacing: 0.03em; text-transform: uppercase; }
  .gh-page-cat { font-size: 0.78rem; font-weight: 700; opacity: 0.94; }
  .gh-page-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 12px;
    flex: 1;
    background: var(--surface-2, var(--surface));
  }
  @media (min-width: 600px) { .gh-page-grid { grid-template-columns: repeat(3, 1fr); } }
  .gh-tile {
    position: relative;
    background: var(--surface);
    border-radius: var(--radius-md, 10px);
    border: 1px solid var(--line);
    padding: 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 6px;
    cursor: pointer;
    transition: transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease;
  }
  .gh-tile:hover {
    transform: translateY(-2px);
    border-color: var(--accent);
    box-shadow: var(--shadow-sm, 0 6px 16px color-mix(in srgb, var(--ink) 12%, transparent));
  }
  .gh-badge {
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 2;
    padding: 3px 7px;
    border-radius: 6px;
    font-size: 0.7rem;
    font-weight: 900;
    transform: rotate(-4deg);
    background: var(--gh-badge-bg, var(--err));
    color: var(--gh-badge-fg, var(--surface));
  }
  .gh-img-box {
    height: 96px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: var(--radius-sm, 8px);
    background: var(--surface-2, var(--surface));
  }
  .gh-img-box img { max-width: 100%; max-height: 100%; object-fit: contain; }
  .gh-tile-title {
    font-size: 0.78rem;
    font-weight: 800;
    line-height: 1.2;
    color: var(--ink);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .gh-tile-sub {
    font-size: 0.66rem;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .gh-price-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 4px; margin-top: 2px; }
  .gh-price-tag {
    background: var(--gh-price-bg, var(--warn));
    color: var(--gh-price-fg, var(--ink));
    padding: 3px 7px;
    border-radius: 6px;
    font-weight: 900;
    line-height: 1;
    display: inline-flex;
    align-items: flex-start;
    font-variant-numeric: tabular-nums;
  }
  .gh-price-eu { font-size: 1.25rem; }
  .gh-price-ct { font-size: 0.72rem; margin-left: 1px; margin-top: 1px; }
  .gh-old-price {
    font-size: 0.7rem;
    color: var(--muted);
    text-decoration: line-through;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .gh-quick-actions { display: flex; gap: 4px; justify-content: flex-end; }
  .gh-icon-btn {
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    border-radius: 6px;
    padding: 2px 6px;
    font-size: 0.7rem;
    font-weight: 700;
    cursor: pointer;
  }
  .gh-icon-btn.watched {
    background: color-mix(in srgb, var(--warn) 24%, var(--surface));
    border-color: var(--warn);
  }
  .gh-page-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 12px;
    font-size: 0.7rem;
    color: var(--muted);
    background: var(--surface);
    border-top: 1px solid var(--line);
  }
  .gh-nav-bar { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 6px 0; }
  .gh-nav-btn {
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    border-radius: var(--radius-full, 999px);
    padding: 7px 16px;
    font-weight: 700;
    cursor: pointer;
  }
  .gh-nav-btn:disabled { opacity: 0.4; cursor: default; }
  .gh-scrubber { width: 160px; accent-color: var(--gh-store-primary, var(--accent)); }

  /* Grid, Watchlist, Loyalty, Modal */
  .gh-filters { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .gh-input {
    flex: 1;
    min-width: 180px;
    padding: 8px 12px;
    border-radius: var(--radius-md, 10px);
    border: 1px solid var(--line);
    background: var(--surface-2, var(--surface));
    color: var(--ink);
    font-size: 0.86rem;
  }
  .gh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 10px; }
  .gh-card {
    border-radius: var(--radius-lg, 12px);
    padding: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .gh-card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
    flex-wrap: wrap;
  }
  .gh-card-title { margin: 0 0 10px; font-size: 0.96rem; font-weight: 700; color: var(--ink); }
  .gh-card-title-flush { margin: 0; font-size: 0.96rem; font-weight: 700; color: var(--ink); }
  .gh-watchlist-head { font-weight: 800; font-size: 0.86rem; margin-bottom: 8px; }
  .gh-watchlist-row { display: flex; flex-wrap: wrap; gap: 8px; }
  .gh-coupon-card { display: flex; flex-direction: column; gap: 6px; }
  .gh-coupon-title { font-weight: 800; font-size: 0.86rem; }
  .gh-coupon-meta { font-size: 0.78rem; color: var(--muted); }
  .gh-receipt-list { display: flex; flex-direction: column; gap: 8px; }
  .gh-receipt-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .gh-receipt-store { font-weight: 800; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .gh-receipt-meta { font-size: 0.78rem; color: var(--muted); }
  .gh-receipt-total { font-weight: 900; font-size: 1rem; font-variant-numeric: tabular-nums; }
  .gh-synced-pill {
    font-size: 0.7rem;
    padding: 2px 7px;
    border-radius: var(--radius-full, 999px);
    background: var(--ok);
    color: var(--accent-ink, var(--surface));
  }
  .gh-qr-card {
    background: var(--surface);
    color: var(--ink);
    border-radius: var(--radius-lg, 14px);
    padding: 14px;
    text-align: center;
    cursor: pointer;
    border: 1px solid var(--line);
  }
  .gh-qr-card img { width: 150px; height: 150px; object-fit: contain; image-rendering: pixelated; }
  .gh-qr-store { font-weight: 900; margin-bottom: 6px; }
  .gh-qr-code { padding: 20px; font-family: var(--font-mono, monospace); font-variant-numeric: tabular-nums; }
  .gh-qr-hint { font-size: 0.75rem; color: var(--muted); margin-top: 6px; }
  .gh-modal-backdrop {
    position: fixed;
    inset: 0;
    background: color-mix(in srgb, var(--ink) 55%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    padding: 16px;
  }
  .gh-modal {
    background: var(--surface);
    color: var(--ink);
    border: 1px solid var(--line);
    border-radius: var(--radius-xl, 16px);
    max-width: 480px;
    width: 100%;
    padding: 18px;
    max-height: 90vh;
    overflow-y: auto;
  }
  .gh-modal-qr { text-align: center; }
  .gh-modal-qr img { width: 260px; height: 260px; image-rendering: pixelated; }
  .gh-modal-qr-title { margin: 0 0 8px; }
  .gh-modal-qr-num { font-family: var(--font-mono, monospace); font-size: 1.1rem; margin-top: 8px; font-variant-numeric: tabular-nums; }
  .gh-modal-close { margin-top: 14px; }
  .gh-modal-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
  }
  .gh-modal-meta { font-size: 0.76rem; font-weight: 800; color: var(--muted); }
  .gh-modal-title { margin: 2px 0 6px; }
  .gh-modal-img-wrap {
    text-align: center;
    background: var(--surface-2, var(--surface));
    border: 1px solid var(--line);
    border-radius: var(--radius-md, 10px);
    padding: 10px;
    margin: 8px 0;
  }
  .gh-modal-img-wrap img { max-height: 170px; object-fit: contain; }
  .gh-modal-price-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 10px 0;
    gap: 8px;
  }
  .gh-modal-price { font-size: 1.5rem; font-weight: 900; font-variant-numeric: tabular-nums; }
  .gh-modal-base-price { font-size: 0.76rem; color: var(--muted); }
  .gh-discount-badge {
    margin-left: 8px;
    background: var(--err, #b91c1c);
    color: var(--err-ink, #ffffff);
    padding: 2px 7px;
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 800;
  }
  .gh-modal-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .gh-modal-similar {
    margin-top: 14px;
    border-top: 1px solid var(--line);
    padding-top: 10px;
  }
  .gh-modal-similar-head { font-size: 0.78rem; font-weight: 800; margin-bottom: 6px; }
  .gh-modal-similar-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    padding: 3px 0;
    gap: 8px;
  }
  .gh-empty { padding: 32px 16px; text-align: center; color: var(--muted); font-size: 0.9rem; }
  .gh-toast {
    position: fixed;
    bottom: 84px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--ink);
    color: var(--surface);
    padding: 8px 16px;
    border-radius: var(--radius-full, 999px);
    font-size: 0.82rem;
    font-weight: 700;
    z-index: 10000;
  }
  :is(
    .gh-pill,
    .gh-seg button,
    .gh-ext-btn,
    .gh-chapter,
    .gh-tile,
    .gh-icon-btn,
    .gh-nav-btn,
    .gh-qr-card,
    .gh-input,
    .gh-scrubber
  ):focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    .gh-pill,
    .gh-tile,
    .gh-spread {
      transition: none !important;
    }
    .gh-pill:hover,
    .gh-tile:hover {
      transform: none !important;
    }
  }
  svg text { fill: currentColor !important; }
  :host {
    --faserf-text: currentColor;
    --faserf-text-muted: currentColor;
  }
`;
