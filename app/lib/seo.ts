import type { Metadata } from "next";
import { SITE, ids, absUrl } from "../config/site";
import { hreflangFor, keyForEnglishPath } from "./i18n";

export type PageSeo = {
  path: string;
  /** Full <title>, already containing the brand suffix. Keep it at 60 characters or fewer. */
  title: string;
  /** 140-158 characters, ends with a call to action. */
  description: string;
  image?: string;
};

/** Per-page metadata: unique title/description, self-referencing canonical, OG + Twitter. */
export function buildMetadata({ path, title, description, image }: PageSeo): Metadata {
  const url = absUrl(path);
  const img = image ?? SITE.ogImage;
  return {
    title: { absolute: title },
    description,
    alternates: (() => {
      const key = keyForEnglishPath(path);
      return key ? { canonical: url, languages: hreflangFor(key) } : { canonical: url };
    })(),
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      title,
      description,
      url,
      images: [{ url: img, width: 1200, height: 630, alt: `${SITE.name}, ${SITE.location.city}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

/** Drops null / undefined / empty values so structured data never carries placeholders. */
export function clean<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map(clean).filter((v) => v !== undefined) as unknown as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const c = clean(v);
      if (c === null || c === undefined || c === "") continue;
      if (Array.isArray(c) && c.length === 0) continue;
      out[k] = c;
    }
    return out as T;
  }
  return value;
}

export function businessSchema() {
  const l = SITE.location;
  return clean({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ids.business,
    name: SITE.name,
    alternateName: SITE.brand,
    url: SITE.url,
    logo: absUrl(SITE.logo),
    image: absUrl(SITE.ogImage),
    description:
      "Web design, mobile app development, brand photography and marketing strategy studio in Yerevan, Armenia.",
    telephone: SITE.phone.tel,
    email: SITE.email,
    founder: { "@type": "Person", "@id": `${SITE.url}/#founder`, name: SITE.founder, jobTitle: "Founder", worksFor: { "@id": ids.business } },
    priceRange: SITE.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: l.streetAddress,
      postalCode: l.postalCode,
      addressLocality: l.city,
      addressCountry: l.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: l.geo.latitude, longitude: l.geo.longitude },
    hasMap: l.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: SITE.hours.days,
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    areaServed: [
      { "@type": "City", name: l.city },
      { "@type": "Country", name: l.country },
    ],
    knowsLanguage: SITE.languages,
    // TODO(owner): the Facebook link is a temporary /share/ URL, which must not be used as an entity identifier. It is left out of sameAs until the permanent page URL is supplied.
    sameAs: SITE.social.map((s) => s.href).filter((h) => !h.includes("/share/")),
  });
}

export function websiteSchema() {
  return clean({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ids.website,
    url: SITE.url,
    name: SITE.name,
    inLanguage: "en",
    publisher: { "@id": ids.business },
  });
}

export function serviceSchema(s: { path: string; serviceType: string; name: string; description: string }) {
  return clean({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absUrl(s.path)}#service`,
    serviceType: s.serviceType,
    name: s.name,
    description: s.description,
    url: absUrl(s.path),
    provider: { "@id": ids.business },
    areaServed: { "@type": "City", name: SITE.location.city },
  });
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return clean({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absUrl(t.path),
    })),
  });
}

export function faqSchema(items: { q: string; a: string }[]) {
  return clean({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}

/** Plain page of a given schema.org type (AboutPage, ContactPage, ...) tied to the business. */
export function webPageSchema(p: { path: string; type: "AboutPage" | "ContactPage" | "WebPage" | "CollectionPage"; name: string; description: string; lang?: string }) {
  return clean({
    "@context": "https://schema.org",
    "@type": p.type,
    "@id": `${absUrl(p.path)}#webpage`,
    url: absUrl(p.path),
    name: p.name,
    description: p.description,
    inLanguage: p.lang ?? "en",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.business },
  });
}

export function articleSchema(a: { path: string; title: string; description: string; published: string; updated?: string }) {
  return clean({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absUrl(a.path)}#article`,
    mainEntityOfPage: absUrl(a.path),
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    inLanguage: "en",
    author: { "@id": ids.business },
    publisher: { "@id": ids.business },
    image: absUrl(SITE.ogImage),
  });
}
