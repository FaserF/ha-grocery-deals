import { html, type TemplateResult } from "lit";
import {
  type HaRepoMeta,
  fmtCurrency,
  fmtNumber,
  fmtPercent,
  renderAsyncView,
  renderBarComparison,
  renderBentoKpiCard,
  renderDonutChartSvg,
  renderHeroCard,
  renderStatusPill,
} from "@faserf/ha-ui";
import type { CatalogPayload, LoyaltyPayload } from "../types";

export interface GroceryInsightsInput {
  catalog: CatalogPayload | null;
  loyalty: LoyaltyPayload | null;
  loading?: boolean;
  onRefresh?: () => void;
}

interface InsightsSummary {
  totalOffers: number;
  storeCount: number;
  avgDiscount: number;
  bonusCount: number;
  regularCount: number;
  totalReceiptsValue: number;
  couponsActive: number;
  storeBars: Array<{ label: string; value: number; displayValue: string }>;
  watchlistHits: number;
}

function computeInsights(catalog: CatalogPayload | null, loyalty: LoyaltyPayload | null): InsightsSummary | null {
  if (!catalog && !loyalty) return null;
  const offers = catalog?.offers ?? [];
  const discounts = offers
    .map((o) => o.discount_percent)
    .filter((d): d is number => typeof d === "number" && Number.isFinite(d) && d > 0);
  const avgDiscount = discounts.length > 0 ? discounts.reduce((a, b) => a + b, 0) / discounts.length / 100 : 0;
  const bonusCount = offers.filter((o) => o.is_bonus).length;
  const totalReceiptsValue = (loyalty?.receipts ?? []).reduce(
    (sum, r) => sum + (typeof r.total === "number" && Number.isFinite(r.total) ? r.total : 0),
    0,
  );
  const couponsActive = (loyalty?.coupons ?? []).filter((c) => c.activated).length;
  const storeBars = (catalog?.stores ?? [])
    .slice(0, 8)
    .sort((a, b) => b.offer_count - a.offer_count)
    .map((s) => ({ label: s.name, value: s.offer_count, displayValue: fmtNumber(s.offer_count) }));
  const watchlistHits = (catalog?.watchlist ?? []).filter((w) => w.on_sale || w.match_count > 0).length;

  return {
    totalOffers: offers.length,
    storeCount: catalog?.stores?.length ?? 0,
    avgDiscount,
    bonusCount,
    regularCount: Math.max(0, offers.length - bonusCount),
    totalReceiptsValue,
    couponsActive,
    storeBars,
    watchlistHits,
  };
}

export function renderCustomView(meta: HaRepoMeta, input?: GroceryInsightsInput): TemplateResult {
  const data = computeInsights(input?.catalog ?? null, input?.loyalty ?? null);
  const asyncInput = {
    loading: Boolean(input?.loading) && !data,
    error: null,
    data,
    isEmpty: (d: InsightsSummary | null) => !d || (d.totalOffers === 0 && d.couponsActive === 0),
  };

  return html`
    <div class="ha-tab-enter gh-wrap">
      ${renderHeroCard({
        eyebrow: `${meta.domain} · deals & loyalty`,
        value: meta.panelConfig?.customSubpage?.label || "Deals Intelligence",
        subtitle: "Supermarket savings breakdown, loyalty cards, coupons & receipts",
        badge: renderStatusPill(`v${meta.version}`, "accent"),
      })}

      ${renderAsyncView(asyncInput, {
        skeletonCount: 4,
        emptyHeading: "No grocery deal metrics yet",
        emptyDescription: "Refresh offers or connect a supermarket provider in Config to see savings analytics.",
        emptyActionLabel: input?.onRefresh ? "Refresh Offers" : undefined,
        onEmptyAction: input?.onRefresh,
        renderData: (summary) => html`
          <div class="gh-kpi-grid">
            ${renderBentoKpiCard({
              label: "Active Offers",
              value: fmtNumber(summary.totalOffers),
              delta: `${fmtNumber(summary.storeCount)} stores`,
              deltaTone: "accent",
            })}
            ${renderBentoKpiCard({
              label: "Avg Discount",
              value: fmtPercent(summary.avgDiscount, { maximumFractionDigits: 1 }),
              delta: `${fmtNumber(summary.bonusCount)} app/bonus`,
              deltaTone: summary.avgDiscount >= 0.2 ? "pos" : "accent",
            })}
            ${renderBentoKpiCard({
              label: "Watchlist Hits",
              value: fmtNumber(summary.watchlistHits),
              delta: `${fmtNumber(summary.couponsActive)} coupons active`,
              deltaTone: summary.watchlistHits > 0 ? "pos" : "warn",
            })}
            ${renderBentoKpiCard({
              label: "Receipts Total",
              value: fmtCurrency(summary.totalReceiptsValue, "EUR"),
              delta: "Synced spend history",
              deltaTone: "accent",
            })}
          </div>

          <div class="gh-split-grid">
            <div class="gh-card">
              <h3 class="gh-section-title">Offers by Supermarket</h3>
              ${summary.storeBars.length
                ? renderBarComparison(summary.storeBars)
                : html`<p class="gh-coupon-meta">No store breakdown available.</p>`}
            </div>
            <div class="gh-card">
              <h3 class="gh-section-title">Deal Type Split</h3>
              ${renderDonutChartSvg(
                [
                  { label: "Regular", value: summary.regularCount },
                  { label: "App / Bonus", value: summary.bonusCount },
                ],
                { size: 132, centerLabel: "Deals" },
              )}
            </div>
          </div>
        `,
      })}
    </div>
  `;
}
