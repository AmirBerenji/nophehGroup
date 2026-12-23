/**
 * Armenia price list, the ONLY place where prices live. Every number on /pricing (and /hy/pricing, /fa/pricing)
 * and in its structured data is read from here. All amounts are whole AMD (integers).
 *
 * To change a price: edit the number below, run `node scripts/test-pricing.cjs`, rebuild.
 * Totals, "separate price" and savings are calculated from these numbers; they are not typed anywhere else.
 */

export type PlanId = "starter" | "business" | "premium";
export type PhotoId = "basic" | "business" | "premium";
export type BundleId = "launch" | "growth" | "complete";
export type ExtraId =
  | "social" | "automation" | "chatbot" | "warehouse" | "whatsappAi" | "language" | "gateway"
  | "food" | "realestate" | "creative"
  | "software" | "mobile" | "crm" | "advancedAi";

export const COMMITMENT_MONTHS = 12;
export const DEPOSIT_PERCENT = 50;

export const PLAN_IDS: PlanId[] = ["starter", "business", "premium"];
export const PHOTO_IDS: PhotoId[] = ["basic", "business", "premium"];
export const BUNDLE_IDS: BundleId[] = ["launch", "growth", "complete"];

/** Websites: monthly price (12 payments) and the starting price of a one-time purchase. */
export const WEBSITE: Record<PlanId, { monthly: number; oneTimeFrom: number; updateMinutes: number }> = {
  starter: { monthly: 14_900, oneTimeFrom: 119_000, updateMinutes: 15 },
  business: { monthly: 29_900, oneTimeFrom: 249_000, updateMinutes: 30 },
  premium: { monthly: 49_900, oneTimeFrom: 399_000, updateMinutes: 60 },
};

/** Product photography. `monthlyInitial` is the photography payment when the package is paid monthly. */
export const PHOTO: Record<PhotoId, { price: number; monthlyInitial: number; products: number; photos: number }> = {
  basic: { price: 24_900, monthlyInitial: 19_900, products: 5, photos: 10 },
  business: { price: 49_900, monthlyInitial: 39_900, products: 15, photos: 30 },
  premium: { price: 79_900, monthlyInitial: 69_900, products: 25, photos: 50 },
};

/** Combined packages: which website and which photography plan they contain, and the package price. */
export const BUNDLE: Record<BundleId, { website: PlanId; photo: PhotoId; price: number }> = {
  launch: { website: "starter", photo: "basic", price: 129_000 },
  growth: { website: "business", photo: "business", price: 269_000 },
  complete: { website: "premium", photo: "premium", price: 439_000 },
};

/** Optional maintenance after the first year. */
export const CARE: Record<PlanId, number> = { starter: 7_900, business: 14_900, premium: 24_900 };

export type ExtraGroup = "digital" | "photography" | "custom";
/** Additional services. `price: null` = "Request a quote". `unit` is shown after the price. */
export const EXTRAS: { id: ExtraId; group: ExtraGroup; price: number | null; unit?: "month" | "photo" }[] = [
  { id: "social", group: "digital", price: 79_900, unit: "month" },
  { id: "automation", group: "digital", price: 79_000 },
  { id: "chatbot", group: "digital", price: 119_000 },
  { id: "warehouse", group: "digital", price: 149_000 },
  { id: "whatsappAi", group: "digital", price: 199_000 },
  { id: "language", group: "digital", price: 35_000 },
  { id: "gateway", group: "digital", price: 59_000 },
  { id: "food", group: "photography", price: 4_000, unit: "photo" },
  { id: "realestate", group: "photography", price: 24_900 },
  { id: "creative", group: "photography", price: 8_000, unit: "photo" },
  { id: "software", group: "custom", price: null },
  { id: "mobile", group: "custom", price: null },
  { id: "crm", group: "custom", price: null },
  { id: "advancedAi", group: "custom", price: null },
];

/** WhatsApp number used for package enquiries (same as the site's own WhatsApp link in app/config/site.ts). */
export const WHATSAPP_NUMBER = "37495838831";
