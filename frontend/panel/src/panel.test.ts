import { describe, expect, it } from "vitest";
import { resolveInitialPanelRoute, type HaRepoMeta } from "@faserf/ha-ui";
import { splitPriceParts } from "./types";
import { renderCustomView } from "./views/custom-view";

const mockMeta = {
  name: "Grocery Deals",
  domain: "grocery_hub",
  version: "10.0.0",
  readmeSections: [],
  panelConfig: { customSubpage: { label: "Deals Intelligence" } },
} as unknown as HaRepoMeta;

describe("ha-grocery-deals", () => {
  it("resolves initial panel route", () => {
    expect(resolveInitialPanelRoute({ startTab: "overview" }, "")).toEqual({
      tab: "overview",
      sysTab: "config",
    });
  });

  it("splits price display into euros and cents", () => {
    expect(splitPriceParts("1,99 €")).toEqual({ euros: "1", cents: "99", currency: "€" });
  });

  it("renders deals intelligence via renderAsyncView", () => {
    const tpl = renderCustomView(mockMeta, {
      catalog: {
        stores: [{ id: "lidl", name: "Lidl", offer_count: 12 }] as never,
        offers: [{ id: "1", discount_percent: 25, is_bonus: true }] as never,
        pages_by_store: {},
        watchlist: [],
        product_filters: [],
        todo_entities: [],
        default_todo_entity: "",
      },
      loyalty: { cards: [], coupons: [], receipts: [] },
    });
    expect(tpl.values.length).toBeGreaterThan(0);
  });
});
