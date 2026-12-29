export type Cta = { label: string; href: string };
/** `link` turns the words `link.text` inside the answer into a link. The visible text and the FAQPage JSON-LD both use `a`, unchanged. */
export type Faq = { q: string; a: string; link?: { text: string; href: string } };
export type Item = { title: string; text: string };

export type GalleryItem = {
  /** Public path */
  src: string;
  /** Descriptive alt text, also shown as the caption */
  alt: string;
  /** Optional filter group (event gallery) */
  category?: string;
};

export type Pricing = {
  heading: string;
  note?: string;
  packages: { name: string; price: string; summary: string; features: string[] }[];
};

/**
 * Everything a service page renders, as data. Replace copy here without touching JSX.
 * A section set to `null` is not rendered at all.
 */
export type ServicePageContent = {
  path: string;
  seo: { title: string; description: string; image?: string };
  /** schema.org Service */
  schema: { serviceType: string; name: string; description: string };
  hero: {
    eyebrow: string;
    /** The one <h1> on the page. Keyword-targeted. */
    h1: string;
    /** How many trailing words of the H1 take the accent colour */
    accentWords: number;
    /** Slogan, rendered as a paragraph under the H1 */
    subtitle: string;
    description: string;
    features: string[];
    primary: Cta;
    secondary: Cta;
    image: string;
    imageAlt: string;
    accent: string;
  };
  intro: { eyebrow: string; heading: string; paragraphs: string[] } | null;
  included: { eyebrow: string; heading: string; items: Item[] } | null;
  process: { eyebrow: string; heading: string; steps: Item[] } | null;
  /** Remote / on-location working note */
  remote?: { eyebrow: string; heading: string; text: string; points: Item[] } | null;
  /** Portfolio / gallery section heading (photography pages) */
  portfolio: { eyebrow: string; heading: string; intro?: string } | null;
  // TODO(owner): prices / packages. Keep null until real numbers are supplied; the section then never renders.
  pricing: Pricing | null;
  faq: { eyebrow: string; heading: string; items: Faq[] } | null;
  finalCta: { heading: string; text: string; button: Cta } | null;
  related: { path: string; title: string; text: string }[];
  gallery?: GalleryItem[];
};
