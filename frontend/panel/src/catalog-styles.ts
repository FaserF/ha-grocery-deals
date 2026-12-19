import { css } from "lit";

export const groceryHubStyles = css`
  .gh-wrap { display: flex; flex-direction: column; gap: 12px; padding-bottom: 18px; }
  .gh-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
  .gh-store-strip { display: flex; gap: 8px; overflow-x: auto; padding: 2px 0 6px; scrollbar-width: thin; }
  .gh-pill {
    border: 1px solid var(--ha-ui-glass-border, rgba(128,128,128,0.28));
    background: var(--ha-ui-glass-bg, rgba(255,255,255,0.06));
    color: var(--primary-text-color, inherit);
    border-radius: 999px;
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
  .gh-pill:hover { transform: translateY(-1px); }
  .gh-pill.active { background: var(--gh-store-primary, var(--primary-color, #03a9f4)); color: #fff; border-color: transparent; }
  .gh-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
  .gh-count { opacity: 0.78; font-weight: 600; font-size: 0.74rem; }
  .gh-seg { display: inline-flex; border-radius: 999px; padding: 3px; background: var(--ha-ui-glass-bg, rgba(128,128,128,0.12)); border: 1px solid var(--ha-ui-glass-border, rgba(128,128,128,0.2)); }
  .gh-seg button { border: 0; background: transparent; color: inherit; padding: 5px 12px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
  .gh-seg button.active { background: var(--primary-color, #03a9f4); color: #fff; }
  .gh-ext-btn { text-decoration: none; font-size: 0.78rem; font-weight: 700; padding: 6px 11px; border-radius: 999px; border: 1px solid var(--ha-ui-glass-border, rgba(128,128,128,0.3)); color: inherit; background: var(--ha-ui-glass-bg, transparent); }

  /* Simulated Blätterkatalog */
  .gh-flyer-shell { display: flex; flex-direction: column; gap: 10px; }
  .gh-chapters { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
  .gh-chapter { border: 0; border-radius: 8px; padding: 4px 10px; font-size: 0.75rem; font-weight: 700; cursor: pointer; background: rgba(128,128,128,0.14); color: inherit; white-space: nowrap; }
  .gh-chapter.active { background: var(--gh-store-primary, #cc071e); color: #fff; }
  .gh-spread {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
    perspective: 1400px;
    transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
  }
  @media (min-width: 960px) { .gh-spread.two-up { grid-template-columns: 1fr 1fr; } }
  .gh-page {
    background: #ffffff;
    color: #16181d;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 12px 32px rgba(0,0,0,0.16), 0 0 0 1px rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
    min-height: 460px;
  }
  .gh-page-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    color: #fff;
    background: var(--gh-store-primary, #cc071e);
    border-bottom: 4px solid var(--gh-store-accent, #ffd400);
  }
  .gh-page-brand { font-size: 1.05rem; font-weight: 900; letter-spacing: 0.03em; text-transform: uppercase; }
  .gh-page-cat { font-size: 0.78rem; font-weight: 700; opacity: 0.94; }
  .gh-page-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 12px;
    flex: 1;
    background: linear-gradient(180deg, #fafafa 0%, #f1f3f5 100%);
  }
  @media (min-width: 600px) { .gh-page-grid { grid-template-columns: repeat(3, 1fr); } }
  .gh-tile {
    position: relative;
    background: #fff;
    border-radius: 10px;
    border: 1px solid #e5e7eb;
    padding: 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 6px;
    cursor: pointer;
    transition: transform 150ms ease, box-shadow 150ms ease;
  }
  .gh-tile:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,0.12); }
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
    box-shadow: 0 2px 6px rgba(0,0,0,0.22);
    background: var(--gh-badge-bg, #d91e18);
    color: var(--gh-badge-fg, #fff);
  }
  .gh-img-box { height: 96px; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 8px; background: #fff; }
  .gh-img-box img { max-width: 100%; max-height: 100%; object-fit: contain; }
  .gh-tile-title { font-size: 0.78rem; font-weight: 800; line-height: 1.2; color: #111827; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .gh-tile-sub { font-size: 0.66rem; color: #6b7280; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .gh-price-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 4px; margin-top: 2px; }
  .gh-price-tag {
    background: var(--gh-price-bg, #ffec00);
    color: var(--gh-price-fg, #111);
    padding: 3px 7px;
    border-radius: 6px;
    font-weight: 900;
    line-height: 1;
    display: inline-flex;
    align-items: flex-start;
    box-shadow: 0 2px 4px rgba(0,0,0,0.12);
  }
  .gh-price-eu { font-size: 1.25rem; }
  .gh-price-ct { font-size: 0.72rem; margin-left: 1px; margin-top: 1px; }
  .gh-old-price { font-size: 0.7rem; color: #6b7280; text-decoration: line-through; font-weight: 600; }
  .gh-quick-actions { display: flex; gap: 4px; justify-content: flex-end; }
  .gh-icon-btn { border: 1px solid #d1d5db; background: #f9fafb; color: #111827; border-radius: 6px; padding: 2px 6px; font-size: 0.7rem; font-weight: 700; cursor: pointer; }
  .gh-icon-btn.watched { background: #fef08a; border-color: #eab308; }
  .gh-page-foot { display: flex; justify-content: space-between; align-items: center; padding: 6px 12px; font-size: 0.7rem; color: #6b7280; background: #fff; border-top: 1px solid #e5e7eb; }
  .gh-nav-bar { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 6px 0; }
  .gh-nav-btn { border: 1px solid var(--ha-ui-glass-border, rgba(128,128,128,0.3)); background: var(--ha-ui-glass-bg, rgba(255,255,255,0.08)); color: inherit; border-radius: 999px; padding: 7px 16px; font-weight: 700; cursor: pointer; }
  .gh-nav-btn:disabled { opacity: 0.4; cursor: default; }
  .gh-scrubber { width: 160px; accent-color: var(--gh-store-primary, var(--primary-color, #03a9f4)); }

  /* Grid & Compare + Loyalty + Config cards */
  .gh-filters { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .gh-input { flex: 1; min-width: 180px; padding: 8px 12px; border-radius: 10px; border: 1px solid var(--ha-ui-glass-border, rgba(128,128,128,0.3)); background: var(--card-background-color, rgba(255,255,255,0.06)); color: inherit; font-size: 0.86rem; }
  .gh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 10px; }
  .gh-card { border-radius: 12px; padding: 12px; background: var(--ha-ui-glass-bg, rgba(255,255,255,0.05)); border: 1px solid var(--ha-ui-glass-border, rgba(128,128,128,0.22)); }
  .gh-qr-card { background: #fff; color: #111; border-radius: 14px; padding: 14px; text-align: center; cursor: pointer; border: 1px solid #e5e7eb; }
  .gh-qr-card img { width: 150px; height: 150px; object-fit: contain; image-rendering: pixelated; }
  .gh-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.62); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px; }
  .gh-modal { background: var(--card-background-color, #fff); color: var(--primary-text-color, #111); border-radius: 16px; max-width: 480px; width: 100%; padding: 18px; box-shadow: 0 24px 60px rgba(0,0,0,0.35); max-height: 90vh; overflow-y: auto; }
  .gh-empty { padding: 32px 16px; text-align: center; opacity: 0.78; font-size: 0.9rem; }
  .gh-toast { position: fixed; bottom: 84px; left: 50%; transform: translateX(-50%); background: #111827; color: #fff; padding: 8px 16px; border-radius: 999px; font-size: 0.82rem; font-weight: 700; z-index: 10000; }
`;
