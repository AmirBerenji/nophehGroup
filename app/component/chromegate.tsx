"use client";
import { usePathname } from "next/navigation";
import TopMenu from "./topmenu";
import Footer from "./footer";
import ScrollEffects from "./motion/ScrollEffects";
import StickyCta from "./StickyCta";
import { CHROME } from "../content/chrome";
import type { SiteLang } from "../lib/lang";

/**
 * Wraps the main website's chrome (top navigation + footer) in the language of the page.
 *
 * The English `/am` route is a standalone advertising landing page and must NOT
 * show the main website's navigation or footer: it ships its own
 * self-contained header/footer instead. Every other route keeps the
 * exact same TopMenu + Footer it always had. The Armenian (/hy) and Persian (/fa)
 * pages use the same chrome in their own language.
 */
export default function ChromeGate({ lang = "en", children }: { lang?: SiteLang; children: React.ReactNode }) {
  const pathname = usePathname();
  const isStandaloneLanding = lang === "en" && (pathname === "/am" || pathname?.startsWith("/am/"));

  if (isStandaloneLanding) {
    return (
      <>
        <ScrollEffects />
        {children}
      </>
    );
  }

  return (
    <>
      <a href="#main" className="skip-link">{CHROME[lang].skip}</a>
      <div className="fx-ambient" aria-hidden><i /></div>
      <ScrollEffects />
      <TopMenu lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <StickyCta />
    </>
  );
}
