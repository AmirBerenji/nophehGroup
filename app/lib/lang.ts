import { PAGE_PATH, localPath, type Lang, type PageKey } from "../content/i18n";

/** Every language the site is served in. English has no URL prefix. */
export type SiteLang = "en" | Lang;
export const SITE_LANGS: SiteLang[] = ["en", "hy", "fa"];

export const LANG_META: Record<SiteLang, { native: string; dir: "ltr" | "rtl"; locale: string }> = {
  en: { native: "English", dir: "ltr", locale: "en_US" },
  hy: { native: "Հայերեն", dir: "ltr", locale: "hy_AM" },
  fa: { native: "فارسی", dir: "rtl", locale: "fa_IR" },
};

export function langFromPath(pathname: string | null | undefined): SiteLang {
  const first = (pathname ?? "/").split("/")[1];
  return first === "hy" || first === "fa" ? first : "en";
}

/** "/hy/webdesign" -> "/webdesign", "/hy" -> "/", "/webdesign" -> "/webdesign". */
export function englishPath(pathname: string | null | undefined): string {
  const p = pathname ?? "/";
  const lang = langFromPath(p);
  if (lang === "en") return p;
  const rest = p.slice(lang.length + 1);
  return rest === "" ? "/" : rest;
}

/**
 * Prefix an English path (optionally with a #hash) for a language.
 * withLang("hy", "/webdesign") -> "/hy/webdesign"; withLang("hy", "/#about") -> "/hy#about"; English is unchanged.
 */
export function withLang(lang: SiteLang, href: string): string {
  if (lang === "en") return href;
  if (!href.startsWith("/")) return href;
  const hashAt = href.indexOf("#");
  const path = hashAt === -1 ? href : href.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  const base = path === "/" ? `/${lang}` : `/${lang}${path}`;
  return base + hash;
}

export function pageKeyForPath(enPath: string): PageKey | null {
  const hit = (Object.entries(PAGE_PATH) as [PageKey, string][]).find(([, p]) => p === enPath);
  return hit ? hit[0] : null;
}

/**
 * Where the language switcher sends you from the current page.
 * A page that exists in the target language links to its exact translation; a page that is not translated yet
 * (about, blog, contact, privacy) links to the home page of that language instead.
 */
export function switchHref(pathname: string | null | undefined, target: SiteLang): { href: string; samePage: boolean } {
  const en = englishPath(pathname);
  const key = pageKeyForPath(en);
  if (target === "en") return { href: en, samePage: true };
  if (key) return { href: localPath(target, key), samePage: true };
  return { href: `/${target}`, samePage: false };
}
