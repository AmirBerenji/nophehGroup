"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANG_META, SITE_LANGS, switchHref, type SiteLang } from "../lib/lang";
import { CHROME } from "../content/chrome";

/**
 * English | Հայերեն | فارسی. Plain crawlable links (no flags, no automatic redirects).
 * Each link opens the same page in that language; a page with no translation yet opens that language's home page.
 */
export default function LanguageSwitcher({
  lang,
  variant,
  onNavigate,
}: {
  lang: SiteLang;
  variant: "desktop" | "mobile" | "footer";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const label = CHROME[lang].language;

  const base = "inline-flex items-center justify-center rounded-full font-medium transition-colors duration-300";
  const size =
    variant === "desktop"
      ? "min-h-9 min-w-9 px-3 text-sm"
      : variant === "mobile"
      ? "min-h-12 flex-1 px-3 text-base"
      : "min-h-11 min-w-11 px-3 text-sm";
  const wrap =
    variant === "desktop"
      ? "hidden items-center gap-0.5 md:flex"
      : variant === "mobile"
      ? "flex gap-2"
      : "mt-3 flex flex-wrap gap-2";

  return (
    <nav aria-label={label} className={variant === "desktop" ? "hidden md:block" : undefined}>
      <ul className={variant === "desktop" ? "flex items-center gap-0.5 border-s border-white/15 ps-2" : wrap}>
        {SITE_LANGS.map((code) => {
          const current = code === lang;
          const { href } = switchHref(pathname, code);
          return (
            <li key={code} className={variant === "mobile" ? "flex flex-1" : undefined}>
              <Link
                href={href}
                lang={code}
                hrefLang={code}
                dir={LANG_META[code].dir}
                aria-current={current ? "true" : undefined}
                onClick={onNavigate}
                className={`${base} ${size} ${
                  current
                    ? "bg-white/15 text-white ring-1 ring-white/20"
                    : variant === "footer"
                    ? "border border-white/15 text-slate-300 hover:text-white"
                    : "text-slate-300 hover:text-white"
                } ${variant === "mobile" ? "w-full" : ""}`}
              >
                {LANG_META[code].native}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
