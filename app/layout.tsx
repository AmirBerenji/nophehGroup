import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ChromeGate from "./component/chromegate";
import JsRevealFlag from "./component/motion/JsRevealFlag";
import TrackClicks from "./component/TrackClicks";
import JsonLd from "./component/seo/JsonLd";
import { SITE } from "./config/site";
import { businessSchema, websiteSchema } from "./lib/seo";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], display: "swap" });

/**
 * Site-wide defaults only. Title, description, canonical, Open Graph and Twitter are set per page
 * (see app/lib/seo.ts buildMetadata) so no page can inherit another page's canonical or og:url.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  authors: [{ name: SITE.founder }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification=vTdq19hKmIpPZqaIYAVG8NTj_4LcxWTGX2N05IWFSkQ",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  other: {
    "geo.region": SITE.location.regionCode,
    "geo.placename": SITE.location.city,
    "geo.position": `${SITE.location.geo.latitude};${SITE.location.geo.longitude}`,
    ICBM: `${SITE.location.geo.latitude}, ${SITE.location.geo.longitude}`,
  },
};

export const viewport: Viewport = { themeColor: SITE.themeColor };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <JsonLd data={businessSchema()} />
        <JsonLd data={websiteSchema()} />
      </head>
      <body className={jakarta.className}>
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
        <ChromeGate>{children}</ChromeGate>
        <JsRevealFlag />
        <TrackClicks />
        <Analytics />
      </body>
    </html>
  );
}
