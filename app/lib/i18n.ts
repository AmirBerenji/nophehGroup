import type { Metadata } from "next";
import { SITE, absUrl } from "../config/site";
import { PAGES, PAGE_PATH, UIS, localPath, type Lang, type PageKey } from "../content/i18n";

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
  const p = PAGES[lang][key];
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
