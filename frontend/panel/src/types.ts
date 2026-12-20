export interface CatalogOffer {
  id: string;
  provider: string;
  store_name: string;
  market_title: string;
  entry_id: string;
  title: string;
  brand: string;
  category: string;
  price: number | null;
  price_display: string;
  old_price: number | null;
  old_price_display: string;
  discount_percent: number | null;
  discount_badge: string;
  base_price: string;
  image_url: string;
  valid_from: string;
  valid_until: string;
  prospekt_url: string;
  is_bonus: boolean;
  is_next_week: boolean;
}

export interface StoreMeta {
  id: string;
  name: string;
  primary: string;
  accent: string;
  badge_bg: string;
  badge_fg: string;
  price_bg: string;
  price_fg: string;
  prospekt_url: string;
  valid_until: string;
  offer_count: number;
  entry_id: string;
}

export interface FlyerPage {
  page: number;
  store: string;
  category: string;
  items: CatalogOffer[];
}

export interface WatchlistItem {
  query: string;
  match_count: number;
  best_price: number | null;
  best_price_display?: string;
  best_store: string | null;
  on_sale?: boolean;
  on_sale_stores?: string[];
  offers: CatalogOffer[];
}

export interface TodoEntity {
  entity_id: string;
  name: string;
}

export interface CatalogPayload {
  stores: StoreMeta[];
  offers: CatalogOffer[];
  pages_by_store: Record<string, FlyerPage[]>;
  watchlist: WatchlistItem[];
  product_filters: string[];
  todo_entities: TodoEntity[];
  default_todo_entity: string;
  default_view_mode?: "flipbook" | "grid";
  offers_per_page?: number;
  last_updated?: string;
}

export interface LoyaltyCard {
  provider: string;
  store_name: string;
  entry_id: string;
  title: string;
  card_number: string;
  entity_id?: string | null;
  image_url?: string | null;
}

export interface CouponItem {
  id: string;
  provider: string;
  store_name: string;
  entry_id: string;
  title: string;
  discount: string;
  description: string;
  image_url: string;
  valid_until: string;
  activated: boolean;
}

export interface ReceiptItem {
  id: string;
  provider: string;
  store_name: string;
  entry_id: string;
  date: string;
  total: number | null;
  total_display: string;
  market: string;
  item_count: number;
  items: Array<Record<string, unknown>>;
}

export interface LoyaltyPayload {
  cards: LoyaltyCard[];
  coupons: CouponItem[];
  receipts: ReceiptItem[];
  finance_hub_available?: boolean;
  synced_receipt_ids?: string[];
}

export interface ProviderEntry {
  entry_id: string;
  title: string;
  provider_type: string;
  store_name: string;
  primary: string;
  state: string;
  offer_count: number;
  coupon_count: number;
  receipt_count: number;
  has_loyalty_card: boolean;
  last_success: string | null;
}

export function splitPriceParts(priceDisplay: string): { euros: string; cents: string; currency: string } {
  const cleaned = (priceDisplay || "").replace(/\s+/g, " ").trim();
  const match = cleaned.match(/(\d+)[.,](\d{2})/);
  if (!match) {
    return { euros: cleaned || "—", cents: "", currency: "" };
  }
  return { euros: match[1], cents: match[2], currency: "€" };
}

export function proxyImageUrl(rawUrl: string): string {
  if (!rawUrl) return "";
  return `/api/grocery_hub/image?url=${encodeURIComponent(rawUrl)}`;
}

export const FALLBACK_IMG_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='120' viewBox='0 0 160 120'%3E%3Crect width='160' height='120' rx='12' fill='%23e5e7eb'/%3E%3Cpath d='M52 78l16-20 14 16 10-12 16 16H52z' fill='%239ca3af'/%3E%3Ccircle cx='66' cy='46' r='8' fill='%239ca3af'/%3E%3C/svg%3E";
