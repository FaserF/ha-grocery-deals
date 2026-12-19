import { describe, expect, it } from "vitest";
import { FALLBACK_IMG_SVG, proxyImageUrl, splitPriceParts } from "./types";
import { resolveInitialPanelRoute } from "@faserf/ha-ui";

describe("grocery-hub-panel", () => {
  it("resolves initial panel route", () => {
    expect(resolveInitialPanelRoute({ startTab: "overview" }, "")).toEqual({
      tab: "overview",
      sysTab: "config",
    });
  });

  it("splits German EUR price strings for flyer price tags", () => {
    expect(splitPriceParts("1,49 €")).toEqual({ euros: "1", cents: "49", currency: "€" });
    expect(splitPriceParts("12.99 €")).toEqual({ euros: "12", cents: "99", currency: "€" });
  });

  it("builds allowlisted proxy URL and fallback SVG", () => {
    const raw = "https://img.rewe-static.de/p/1.jpg";
    expect(proxyImageUrl(raw)).toBe(`/api/grocery_hub/image?url=${encodeURIComponent(raw)}`);
    expect(FALLBACK_IMG_SVG.startsWith("data:image/svg+xml")).toBe(true);
  });
});
