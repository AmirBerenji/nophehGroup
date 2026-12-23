import { absUrl, ids } from "../config/site";
import { clean } from "./seo";
import { BUNDLE, BUNDLE_IDS, EXTRAS, PHOTO, PHOTO_IDS, PLAN_IDS, WEBSITE } from "../content/pricing.data";
import { PRICING_TEXT } from "../content/pricing";
import type { SiteLang } from "./lang";

/** Offer catalog for the pricing page. Every price is read from pricing.data.ts, so it always matches what is shown. */
export function pricingSchema(lang: SiteLang, path: string) {
  const t = PRICING_TEXT[lang];
  const offer = (name: string, price: number, unit?: string) =>
    ({
      "@type": "Offer",
      name,
      priceCurrency: "AMD",
      price,
      priceSpecification: unit ? { "@type": "UnitPriceSpecification", price, priceCurrency: "AMD", unitCode: unit } : undefined,
      seller: { "@id": ids.business },
      areaServed: { "@type": "Country", name: "Armenia" },
    });
  const items = [
    ...PLAN_IDS.map((id) => offer(`${t.websites.heading}: ${t.websites.plans[id].name} (${t.websites.monthly})`, WEBSITE[id].monthly, "MON")),
    ...PHOTO_IDS.map((id) => offer(`${t.photography.heading}: ${t.photography.plans[id].name}`, PHOTO[id].price)),
    ...BUNDLE_IDS.map((id) => offer(t.bundles.plans[id].name, BUNDLE[id].price)),
    ...EXTRAS.filter((e) => e.price !== null).map((e) => offer(t.extras.names[e.id], e.price as number)),
  ];
  return clean({
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${absUrl(path)}#pricing`,
    name: t.seo.title,
    url: absUrl(path),
    inLanguage: lang,
    itemListElement: items,
  });
}
