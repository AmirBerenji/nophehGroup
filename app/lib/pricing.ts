import {
  BUNDLE, COMMITMENT_MONTHS, PHOTO, WEBSITE, WHATSAPP_NUMBER,
  type BundleId, type PhotoId, type PlanId,
} from "../content/pricing.data";
import type { SiteLang } from "./lang";

const NBSP = "\u00A0";

/**
 * 14900 -> "14,900 AMD" (en), "14 900 ֏" (hy), "14,900 AMD" (fa). Whole AMD, Latin digits in every language so the
 * numbers match the price list exactly. The currency stays at the end; RTL pages wrap the figure in dir="ltr" (see Money).
 */
export function formatAmd(n: number, lang: SiteLang): string {
  const int = Math.round(n);
  const digits = String(Math.abs(int));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, lang === "hy" ? NBSP : ",");
  return `${int < 0 ? "-" : ""}${grouped}${NBSP}${lang === "hy" ? "\u058F" : "AMD"}`;
}

/** Fills {name} placeholders in translated strings. */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
}

/** 12 monthly payments of a website plan. */
export const yearTotal = (plan: PlanId) => WEBSITE[plan].monthly * COMMITMENT_MONTHS;

/** What the website and the photography plan cost when bought separately (one-time). */
export const separatePrice = (id: BundleId) => WEBSITE[BUNDLE[id].website].oneTimeFrom + PHOTO[BUNDLE[id].photo].price;

export const bundleSaving = (id: BundleId) => separatePrice(id) - BUNDLE[id].price;

/** Monthly option of a combined package: the photography payment up front, then 12 website payments. */
export function bundleMonthly(id: BundleId) {
  const { website, photo } = BUNDLE[id];
  const initial = PHOTO[photo as PhotoId].monthlyInitial;
  const monthly = WEBSITE[website].monthly;
  return { initial, monthly, total: initial + monthly * COMMITMENT_MONTHS };
}

/** wa.me link with a ready-to-send message. Nothing is sent automatically: the visitor presses send in WhatsApp. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
