import type { Metadata } from "next";
import { SITE, absUrl } from "../config/site";
import { PAGES, PAGE_PATH, UIS, localPath, type Lang, type PageKey } from "../content/i18n";
import { HOMES } from "../content/homes";
import { SERVICES } from "../content/services";
import { PRICING_TEXT } from "../content/pricing";
import { INFO } from "../content/info";

/** Reciprocal hreflang set for one page: en, hy, fa and x-default (English). */
export function hreflangFor(key: PageKey): Record<string, string> {
  return {
    en: absUrl(PAGE_PATH[key]),
    hy: absUrl(localPath("hy", key)),
    fa: absUrl(localPath("fa", key)),
    "x-default": absUrl(PAGE_PATH[key]),
  };
}

export function keyForEnglishPath(path: string): PageKey | null {
  const hit = (Object.entries(PAGE_PATH) as [PageKey, string][]).find(([, p]) => p === path);
  return hit ? hit[0] : null;
}

/** Metadata for a localized page: translated title/description, self-canonical, reciprocal hreflang. */
export function localizedMetadata(lang: Lang, key: PageKey): Metadata {
  // The home page has its own full content file; the other pages still use the short summaries in content/i18n.ts.
  const p = key === "home" ? HOMES[lang].seo : key === "pricing" ? PRICING_TEXT[lang].seo : key === "about" || key === "contact" ? INFO[lang][key].seo : SERVICES[key]?.[lang].seo ?? PAGES[lang][key];
  const url = absUrl(localPath(lang, key));
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url, languages: hreflangFor(key) },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: UIS[lang].locale,
      title: p.title,
      description: p.description,
      url,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [SITE.ogImage] },
  };
}
