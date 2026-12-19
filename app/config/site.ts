/**
 * Single source of truth for every business fact on the site.
 * Metadata, JSON-LD, footer, contact block and counters all read from here.
 *
 * Unknown values are `null`. Anything that consumes them must omit the field/section when null,
 * so a TODO can never render on the page or end up in structured data.
 */
export const SITE = {
  url: "https://www.nofehstudio.com",
  name: "Nofeh Code Studio",
  brand: "NOFEH",
  founder: "Amir Berenji",
  gaId: "G-67SXLCJ81Z",
  logo: "/assets/logo.png",
  ogImage: "/og-image.jpg",
  twitterImage: "/twitter-image.jpg",
  themeColor: "#04141c",

  phone: { display: "+374 95 838 831", tel: "+37495838831" },
  email: "nofehcodestudio@gmail.com",

  location: {
    city: "Yerevan",
    country: "Armenia",
    countryCode: "AM",
    regionCode: "AM-ER",
    geo: { latitude: 40.1776, longitude: 44.5126 },
    // TODO(owner): street address, e.g. "12 Example St". Leave null until confirmed.
    streetAddress: null as string | null,
    // TODO(owner): postal code. Leave null until confirmed.
    postalCode: null as string | null,
  },

  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const,
    opens: "08:00",
    closes: "19:00",
    display: "Mon – Fri: 8:00 AM – 7:00 PM",
    closedNote: "Closed Saturday & Sunday",
  },

  /** ISO language codes spoken (site content itself is English only) */
  languages: ["en", "hy", "fa"] as const,
  languageNames: ["English", "Armenian", "Persian"] as const,

  social: [
    { label: "Facebook", href: "https://www.facebook.com/share/1CoNkKtDE5/" },
    { label: "Instagram", href: "https://www.instagram.com/nofeh_code_studio/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nofeh-code-studio/" },
  ],

  stats: {
    clientWebsites: 8,
    coreDisciplines: 3,
    photographySpecialities: 4,
  },

  // TODO(owner): price range for LocalBusiness schema, e.g. "$$". Leave null until confirmed.
  priceRange: null as string | null,
} as const;

/** Every indexable route. `file` is the page source, used for sitemap lastModified. */
export const ROUTES = [
  { path: "/", name: "Home", file: "app/(main)/page.tsx" },
  { path: "/webdesign", name: "Website & Mobile App Design", file: "app/webdesign/page.tsx" },
  { path: "/marketing", name: "Marketing Strategy", file: "app/marketing/page.tsx" },
  { path: "/photography", name: "Brand Photography", file: "app/photography/page.tsx" },
  { path: "/photography/product", name: "Product Photography", file: "app/photography/product/page.tsx" },
  { path: "/photography/property", name: "Real Estate & Interior Photography", file: "app/photography/property/page.tsx" },
  { path: "/photography/event", name: "Event Photography", file: "app/photography/event/page.tsx" },
] as const;

/** Canonical form: absolute, no trailing slash, home included. Same form is used in the sitemap. */
export function absUrl(path: string): string {
  if (path === "/" || path === "") return SITE.url;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const ids = {
  business: `${SITE.url}/#business`,
  website: `${SITE.url}/#website`,
} as const;
