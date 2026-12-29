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
  /** Same number as the phone (supplied by the owner). */
  messengers: [
    { label: "WhatsApp", href: "https://wa.me/37495838831" },
    { label: "Telegram", href: "https://t.me/+37495838831" },
  ],

  location: {
    city: "Yerevan",
    country: "Armenia",
    countryCode: "AM",
    regionCode: "AM-ER",
    // Pin supplied by the owner (Google Maps).
    geo: { latitude: 40.1996211, longitude: 44.489935 },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=40.1996211%2C44.489935",
    // Address as supplied by the owner. TODO(owner): confirm the spelling of "Merglyan".
    streetAddress: "4th floor, Hakob Hakobyan st, Merglyan, Section 4" as string | null,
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
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nofeh-code-studio/" },
  ],

  stats: {
    clientWebsites: 10,
    coreDisciplines: 3,
    // Product, real estate and event photography are the three published specialities. Raise to 4 only when /photography/food is published.
    photographySpecialities: 3,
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
  { path: "/pricing", name: "Pricing", file: "app/pricing/page.tsx" },
  { path: "/about", name: "About", file: "app/about/page.tsx" },
  { path: "/contact", name: "Contact", file: "app/contact/page.tsx" },
  { path: "/blog", name: "Blog", file: "app/blog/page.tsx" },
  { path: "/privacy", name: "Privacy Policy", file: "app/privacy/page.tsx" },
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
