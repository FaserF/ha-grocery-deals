import { html, nothing, type TemplateResult } from "lit";
import type { CouponItem, LoyaltyCard, LoyaltyPayload, ReceiptItem } from "../types";

export function renderLoyaltyView(
  payload: LoyaltyPayload | null,
  onEnlargeCard: (card: LoyaltyCard) => void,
  onActivateCoupon: (coupon: CouponItem) => void,
): TemplateResult {
  if (!payload) {
    return html`<div class="gh-card gh-empty">Loading loyalty cards, coupons & receipts…</div>`;
  }

  return html`
    <div class="gh-wrap">
      <div class="gh-card">
        <h3 style="margin:0 0 10px;">Loyalty Card QR Codes</h3>
        ${payload.cards.length
          ? html`
              <div class="gh-grid">
                ${payload.cards.map(
                  (card) => html`
                    <div class="gh-qr-card" @click=${() => onEnlargeCard(card)}>
                      <div style="font-weight:900;margin-bottom:6px;">${card.store_name}</div>
                      ${card.image_url
                        ? html`<img src=${card.image_url} alt=${card.store_name} />`
                        : html`<div style="padding:20px;font-family:monospace;">${card.card_number}</div>`}
                      <div style="font-size:0.75rem;color:#6b7280;margin-top:6px;">
                        Tap to enlarge for scanner
                      </div>
                    </div>
                  `,
                )}
              </div>
            `
          : html`<div class="gh-empty">No loyalty cards configured yet. Add card numbers in Config.</div>`}
      </div>

      <div class="gh-card">
        <h3 style="margin:0 0 10px;">Digital Coupons (${payload.coupons.length})</h3>
        ${payload.coupons.length
          ? html`
              <div class="gh-grid">
                ${payload.coupons.map(
                  (c) => html`
                    <div class="gh-card" style="display:flex;flex-direction:column;gap:6px;">
                      <div style="font-weight:800;font-size:0.86rem;">${c.title}</div>
                      <div style="font-size:0.78rem;opacity:0.8;">
                        ${c.discount} ${c.valid_until ? `· until ${c.valid_until}` : ""}
                      </div>
                      <button
                        class="gh-pill ${c.activated ? "active" : ""}"
                        ?disabled=${c.activated}
                        @click=${() => onActivateCoupon(c)}
                      >
                        ${c.activated ? "✓ Activated" : "Activate Coupon"}
                      </button>
                    </div>
                  `,
                )}
              </div>
            `
          : html`<div class="gh-empty">No active coupons (connect Lidl Plus or Norma).</div>`}
      </div>

      <div class="gh-card">
        <h3 style="margin:0 0 10px;">PENNY eBons & Receipts (${payload.receipts.length})</h3>
        ${payload.receipts.length
          ? html`
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${payload.receipts.map(
                  (r: ReceiptItem) => html`
                    <div class="gh-card" style="display:flex;justify-content:space-between;align-items:center;">
                      <div>
                        <div style="font-weight:800;">${r.market || r.store_name}</div>
                        <div style="font-size:0.78rem;opacity:0.75;">${r.date} · ${r.item_count} items</div>
                      </div>
                      <div style="font-weight:900;font-size:1rem;">${r.total_display}</div>
                    </div>
                  `,
                )}
              </div>
            `
          : html`<div class="gh-empty">No eBon receipts stored yet.</div>`}
      </div>
    </div>
  `;
}

export function renderQrModal(card: LoyaltyCard | null, onClose: () => void): TemplateResult | typeof nothing {
  if (!card) return nothing;
  return html`
    <div class="gh-modal-backdrop" @click=${onClose}>
      <div class="gh-modal" style="background:#fff;color:#111;text-align:center;" @click=${(e: Event) => e.stopPropagation()}>
        <h2 style="margin:0 0 8px;">${card.store_name}</h2>
        ${card.image_url
          ? html`<img src=${card.image_url} alt=${card.store_name} style="width:260px;height:260px;image-rendering:pixelated;" />`
          : nothing}
        <div style="font-family:monospace;font-size:1.1rem;margin-top:8px;">${card.card_number}</div>
        <button class="gh-nav-btn" style="margin-top:14px;" @click=${onClose}>Close</button>
      </div>
    </div>
  `;
}
