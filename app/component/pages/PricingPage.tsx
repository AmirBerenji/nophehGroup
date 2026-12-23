import JsonLd from "../seo/JsonLd";
import ContactUs from "../contactus";
import { FaqSection } from "../sections/ServiceSections";
import PricingHero from "../pricing/PricingHero";
import WebsitePackages from "../pricing/WebsitePackages";
import PhotographyPricing from "../pricing/PhotographyPricing";
import BundlePackages from "../pricing/BundlePackages";
import AdditionalServices from "../pricing/AdditionalServices";
import { PRICING_TEXT } from "../../content/pricing";
import { SERVICE_UI } from "../../content/serviceui";
import { localPath } from "../../content/i18n";
import { breadcrumbSchema, faqSchema } from "../../lib/seo";
import { pricingSchema } from "../../lib/pricingSeo";
import { whatsappLink } from "../../lib/pricing";
import { withLang, type SiteLang } from "../../lib/lang";

/** /pricing in one language. English, Armenian and Persian render exactly the same sections. */
export default function PricingPage({ lang }: { lang: SiteLang }) {
  const t = PRICING_TEXT[lang];
  const path = lang === "en" ? "/pricing" : localPath(lang, "pricing");
  const trail = [
    { name: SERVICE_UI[lang].home, path: withLang(lang, "/") },
    { name: t.crumb, path },
  ];
  const consultation = whatsappLink(t.enquiry.consultation);
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(t.faq.items)} />
      <JsonLd data={pricingSchema(lang, path)} />
      <PricingHero t={t.hero} lang={lang} trail={trail} consultationHref={consultation} />
      <WebsitePackages t={t.websites} lang={lang} enquiry={t.enquiry.package} />
      <PhotographyPricing t={t.photography} lang={lang} enquiry={t.enquiry.package} />
      <BundlePackages t={t.bundles} lang={lang} enquiry={t.enquiry.package} />
      <AdditionalServices t={t.extras} lang={lang} enquiry={t.enquiry.package} />
      <FaqSection data={t.faq} accent="#4fd0ee" />
      <ContactUs lang={lang} />
    </>
  );
}
