import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import ChromeGate from "./chromegate";
import JsRevealFlag from "./motion/JsRevealFlag";
import TrackClicks from "./TrackClicks";
import JsonLd from "./seo/JsonLd";
import { SITE } from "../config/site";
import { businessSchema, websiteSchema } from "../lib/seo";
import { jakarta, notoArmenian, vazirmatn } from "../lib/fonts";
import { LANG_META, type SiteLang } from "../lib/lang";

/**
 * The <html> and <body> of every page. Each language has its own root layout, so the server HTML
 * already carries the right lang and dir (crawlers and screen readers see them without running JavaScript).
 * English output is exactly what it was before the languages were added.
 */
export default function RootShell({ lang, children }: { lang: SiteLang; children: React.ReactNode }) {
  const meta = LANG_META[lang];
  const bodyProps =
    lang === "hy"
      ? { className: notoArmenian.variable, style: { fontFamily: `var(--font-hy), ${jakarta.style.fontFamily}, sans-serif` } }
      : lang === "fa"
      ? { className: vazirmatn.variable, style: { fontFamily: "var(--font-fa), sans-serif" } }
      : { className: jakarta.className };

  return (
    <html lang={lang} {...(lang === "en" ? {} : { dir: meta.dir })} data-scroll-behavior="smooth">
      <head>
        <JsonLd data={businessSchema()} />
        <JsonLd data={websiteSchema()} />
      </head>
      <body {...bodyProps}>
        {/* Google tag (gtag.js) */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${SITE.gaId}');
          `}
        </Script>
        <ChromeGate lang={lang}>{children}</ChromeGate>
        <JsRevealFlag />
        <TrackClicks />
        <Analytics />
      </body>
    </html>
  );
}
