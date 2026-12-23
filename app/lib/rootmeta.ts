import type { Metadata, Viewport } from "next";
import { SITE } from "../config/site";

/**
 * Site-wide defaults only. Title, description, canonical, Open Graph and Twitter are set per page
 * (see app/lib/seo.ts buildMetadata) so no page can inherit another page's canonical or og:url.
 * Shared by the three root layouts (English, Armenian, Persian).
 */
export const rootMetadata: Metadata = {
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

export const rootViewport: Viewport = { themeColor: SITE.themeColor };
