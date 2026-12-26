import { html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import repoMeta from "virtual:ha-repo-meta";
import { HaPanelBase, type HaRepoMeta, haChartStyles, haFintechStyles } from "@faserf/ha-ui";
import { groceryHubStyles } from "./catalog-styles";
import type {
  CatalogOffer,
  CatalogPayload,
  CouponItem,
  LoyaltyCard,
  LoyaltyPayload,
} from "./types";
import { renderCatalogView, renderOfferModal } from "./views/catalog-view";
import { renderCustomView } from "./views/custom-view";
import type { GridFilterState } from "./views/grid-view";
import { renderLoyaltyView, renderQrModal } from "./views/loyalty-view";

@customElement("grocery-hub-panel")
export class GroceryHubPanel extends HaPanelBase {
  static styles = [...HaPanelBase.baseStyles, haFintechStyles, haChartStyles, groceryHubStyles];

  @state() private _catalog: CatalogPayload | null = null;
  @state() private _loyalty: LoyaltyPayload | null = null;
  @state() private _loading = false;
  @state() private _selectedStore = "all";
  @state() private _mode: "flipbook" | "grid" = "flipbook";
  @state() private _pageIndex = 0;
  @state() private _twoUp = typeof window !== "undefined" ? window.innerWidth >= 960 : true;
  @state() private _filter: GridFilterState = {
    search: "",
    sortBy: "discount",
    onlyBonus: false,
    week: "all",
  };
  @state() private _activeOffer: CatalogOffer | null = null;
  @state() private _enlargedCard: LoyaltyCard | null = null;
  @state() private _hubToast = "";

  private _loadedOnce = false;
  private _appliedDefaultMode = false;
  private _hubToastTimer: number | null = null;
  private _resizeHandler = () => {
    this._twoUp = window.innerWidth >= 960;
  };
  private _activePageCount(): number {
    const byStore = this._catalog?.pages_by_store;
    if (!byStore) return 0;
    if (this._selectedStore === "all") {
      return Object.values(byStore).reduce((sum, list) => sum + list.length, 0);
    }
    return (byStore[this._selectedStore] || []).length;
  }
  private _keyHandler = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      if (this._activeOffer) this._activeOffer = null;
      if (this._enlargedCard) this._enlargedCard = null;
      return;
    }
    if (this._mode !== "flipbook" || this._activeOffer || this._enlargedCard) return;
    const maxIdx = Math.max(0, this._activePageCount() - 1);
    const step = this._twoUp ? 2 : 1;
    if (e.key === "ArrowRight") this._pageIndex = Math.min(maxIdx, this._pageIndex + step);
    if (e.key === "ArrowLeft") this._pageIndex = Math.max(0, this._pageIndex - step);
  };

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("resize", this._resizeHandler);
    window.addEventListener("keydown", this._keyHandler);
  }

  disconnectedCallback(): void {
    window.removeEventListener("resize", this._resizeHandler);
    window.removeEventListener("keydown", this._keyHandler);
    if (this._hubToastTimer !== null) {
      window.clearTimeout(this._hubToastTimer);
      this._hubToastTimer = null;
    }
    super.disconnectedCallback();
  }

  updated(changed: Map<string, unknown>): void {
    super.updated?.(changed);
    if (this.hass?.callWS && !this._loadedOnce) {
      this._loadedOnce = true;
      void this._loadAll();
    }
  }

  protected get repoMeta(): HaRepoMeta {
    return repoMeta;
  }

  private _showToast(msg: string): void {
    this._hubToast = msg;
    if (this._hubToastTimer !== null) window.clearTimeout(this._hubToastTimer);
    this._hubToastTimer = window.setTimeout(() => {
      if (this._hubToast === msg) this._hubToast = "";
      this._hubToastTimer = null;
    }, 2600);
  }

  private async _loadAll(): Promise<void> {
    if (!this.hass?.callWS) return;
    this._loading = true;
    try {
      const [cat, loy] = await Promise.all([
        this.hass.callWS<CatalogPayload>({ type: "grocery_hub/catalog" }),
        this.hass.callWS<LoyaltyPayload>({ type: "grocery_hub/loyalty" }),
      ]);
      this._catalog = cat;
      this._loyalty = loy;
      if (!this._appliedDefaultMode && cat?.default_view_mode) {
        this._mode = cat.default_view_mode === "grid" ? "grid" : "flipbook";
        this._appliedDefaultMode = true;
      }
    } catch (err) {
      console.error("Failed loading Grocery Hub data:", err);
      this._showToast("Failed to load catalog");
    } finally {
      this._loading = false;
    }
  }

  private async _refreshAll(): Promise<void> {
    if (!this.hass?.callWS) return;
    this._loading = true;
    try {
      await this.hass.callWS({ type: "grocery_hub/refresh" });
      await this._loadAll();
      this._showToast("Offers refreshed");
    } finally {
      this._loading = false;
    }
  }

  private async _addToTodo(offer: CatalogOffer, todoEntity?: string): Promise<void> {
    if (!this.hass?.callWS) return;
    const entity =
      todoEntity ||
      this._catalog?.default_todo_entity ||
      this._catalog?.todo_entities?.[0]?.entity_id ||
      "todo.shopping_list";
    const item = `${offer.title} (${offer.price_display} @ ${offer.store_name})`;
    try {
      await this.hass.callWS({
        type: "grocery_hub/add_to_todo",
        entity_id: entity,
        item,
      });
      this._showToast(`Added to ${entity}`);
    } catch {
      this._showToast("Could not add to shopping list");
    }
  }

  private async _toggleWatch(offer: CatalogOffer): Promise<void> {
    if (!this.hass?.callWS) return;
    try {
      const res = await this.hass.callWS<{ added: boolean }>({
        type: "grocery_hub/toggle_watchlist",
        keyword: offer.title,
      });
      this._showToast(res.added ? "Added to watchlist" : "Removed from watchlist");
      await this._loadAll();
    } catch {
      this._showToast("Could not update watchlist");
    }
  }

  private async _activateCoupon(coupon: CouponItem): Promise<void> {
    if (!this.hass?.callWS) return;
    try {
      await this.hass.callWS({
        type: "grocery_hub/activate_coupon",
        coupon_id: coupon.id,
        entry_id: coupon.entry_id,
      });
      this._showToast("Coupon activated");
      await this._loadAll();
    } catch {
      this._showToast("Coupon activation failed");
    }
  }

  private async _syncReceiptsToFinanceHub(): Promise<void> {
    if (!this.hass?.callWS) return;
    try {
      const res = await this.hass.callWS<{ synced: number }>({
        type: "grocery_hub/sync_receipts",
      });
      this._showToast(`Synced ${res.synced} receipt(s) to Finance Hub`);
      await this._loadAll();
    } catch {
      this._showToast("Finance Hub sync failed");
    }
  }

  protected renderHomeSection() {
    return html`
      ${renderCatalogView({
        payload: this._catalog,
        selectedStore: this._selectedStore,
        mode: this._mode,
        pageIndex: this._pageIndex,
        twoUp: this._twoUp,
        filter: this._filter,
        loading: this._loading,
        onSelectStore: (id) => {
          this._selectedStore = id;
          this._pageIndex = 0;
        },
        onModeChange: (m) => {
          this._mode = m;
        },
        onFilterChange: (patch) => {
          this._filter = { ...this._filter, ...patch };
        },
        onRefresh: () => void this._refreshAll(),
        cb: {
          onPageChange: (idx) => {
            this._pageIndex = idx;
          },
          onSelectOffer: (o) => {
            this._activeOffer = o;
          },
          onAddToTodo: (o) => void this._addToTodo(o),
          onToggleWatch: (o) => void this._toggleWatch(o),
        },
      })}
      ${renderOfferModal(
        this._activeOffer,
        this._catalog?.offers || [],
        this._catalog?.todo_entities || [],
        this._catalog?.default_todo_entity || "",
        () => {
          this._activeOffer = null;
        },
        (o, todo) => void this._addToTodo(o, todo),
        (o) => void this._toggleWatch(o),
      )}
      ${this._hubToast ? html`<div class="gh-toast" role="status" aria-live="polite">${this._hubToast}</div>` : nothing}
    `;
  }

  protected renderCustomSection() {
    return html`
      ${renderCustomView(repoMeta, {
        catalog: this._catalog,
        loyalty: this._loyalty,
        loading: this._loading,
        onRefresh: () => void this._refreshAll(),
      })}
      ${renderLoyaltyView(
        this._loyalty,
        (card) => {
          this._enlargedCard = card;
        },
        (coupon) => void this._activateCoupon(coupon),
        () => void this._syncReceiptsToFinanceHub(),
      )}
      ${renderQrModal(this._enlargedCard, () => {
        this._enlargedCard = null;
      })}
      ${this._hubToast ? html`<div class="gh-toast" role="status" aria-live="polite">${this._hubToast}</div>` : nothing}
    `;
  }
}
