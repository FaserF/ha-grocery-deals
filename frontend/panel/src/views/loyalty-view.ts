import { html, nothing, type TemplateResult } from "lit";
import type { CouponItem, LoyaltyCard, LoyaltyPayload, ReceiptItem } from "../types";

export function renderLoyaltyView(
  payload: LoyaltyPayload | null,
  onEnlargeCard: (card: LoyaltyCard) => void,
  onActivateCoupon: (coupon: CouponItem) => void,
  onSyncFinanceHub?: () => void,
): TemplateResult {
  if (!payload) {
    return html`<div class="gh-card gh-empty">Loading loyalty cards, coupons & receipts…</div>`;
  }
  const syncedSet = new Set(payload.synced_receipt_ids || []);

  return html`
    <div class="gh-wrap">
      <div class="gh-card">
        <h3 class="gh-card-title">Loyalty Card QR Codes</h3>
        ${payload.cards.length
          ? html`
              <div class="gh-grid">
                ${payload.cards.map(
                  (card) => html`
                    <div
                      class="gh-qr-card"
                      role="button"
                      tabindex="0"
                      aria-label=${`Enlarge ${card.store_name} loyalty card QR code`}
                      @click=${() => onEnlargeCard(card)}
                      @keydown=${(e: KeyboardEvent) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onEnlargeCard(card);
                        }
                      }}
                    >
                      <div class="gh-qr-store">${card.store_name}</div>
                      ${card.image_url
                        ? html`<img src=${card.image_url} alt=${card.store_name} />`
                        : html`<div class="gh-qr-code">${card.card_number}</div>`}
                      <div class="gh-qr-hint">Tap to enlarge for scanner</div>
                    </div>
                  `,
                )}
              </div>
            `
          : html`<div class="gh-empty">No loyalty cards configured yet. Add card numbers in Config.</div>`}
      </div>

      <div class="gh-card">
        <h3 class="gh-card-title">Digital Coupons (${payload.coupons.length})</h3>
        ${payload.coupons.length
          ? html`
              <div class="gh-grid">
                ${payload.coupons.map(
                  (c) => html`
                    <div class="gh-card gh-coupon-card">
                      <div class="gh-coupon-title">${c.title}</div>
                      <div class="gh-coupon-meta">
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
        <div class="gh-card-head">
          <h3 class="gh-card-title-flush">Supermarket Receipts (${payload.receipts.length})</h3>
          ${payload.finance_hub_available && onSyncFinanceHub
            ? html`<button class="gh-pill active" @click=${onSyncFinanceHub}>↻ Sync to Finance Hub</button>`
            : nothing}
        </div>
        ${payload.receipts.length
          ? html`
              <div class="gh-receipt-list">
                ${payload.receipts.map((r: ReceiptItem) => {
                  const synced = syncedSet.has(`${r.provider}:${r.id}`);
                  return html`
                    <div class="gh-card gh-receipt-row">
                      <div>
                        <div class="gh-receipt-store">
                          ${r.market || r.store_name}
                          ${synced ? html`<span class="gh-synced-pill">✓ Finance Hub</span>` : nothing}
                        </div>
                        <div class="gh-receipt-meta">${r.store_name} · ${r.date} · ${r.item_count} items</div>
                      </div>
                      <div class="gh-receipt-total">${r.total_display}</div>
                    </div>
                  `;
                })}
              </div>
            `
          : html`<div class="gh-empty">No receipts stored yet (connect Lidl Plus or PENNY eBons).</div>`}
      </div>
    </div>
  `;
}

export function renderQrModal(card: LoyaltyCard | null, onClose: () => void): TemplateResult | typeof nothing {
  if (!card) return nothing;
  return html`
    <div class="gh-modal-backdrop" @click=${onClose}>
      <div
        class="gh-modal gh-modal-qr"
        role="dialog"
        aria-modal="true"
        aria-label=${`${card.store_name} loyalty card`}
        @click=${(e: Event) => e.stopPropagation()}
      >
        <h2 class="gh-modal-qr-title">${card.store_name}</h2>
        ${card.image_url
          ? html`<img src=${card.image_url} alt=${card.store_name} />`
          : nothing}
        <div class="gh-modal-qr-num">${card.card_number}</div>
        <button type="button" class="gh-nav-btn gh-modal-close" @click=${onClose}>Close</button>
      </div>
    </div>
  `;
}
