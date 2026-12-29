import type { ReactNode } from "react";
import PricingCallout from "../sections/PricingCallout";
import { Camera } from "lucide-react";
import PageHero from "../motion/PageHero";
import SectionTitle from "../motion/SectionTitle";
import ServiceJsonLd from "../seo/ServiceJsonLd";
import {
  Breadcrumbs,
  FaqSection,
  RemoteSection,
  FinalCta,
  IncludedSection,
  IntroSection,
  PricingSection,
  ProcessSection,
  RelatedServices,
} from "../sections/ServiceSections";
import type { ServicePageContent } from "../../content/types";
import { SERVICE_UI } from "../../content/serviceui";
import { PHOTO_CRUMB } from "../../content/photoui";
import { photoStrip } from "../../content/strip";
import { withLang, type SiteLang } from "../../lib/lang";

/** Shared layout for the three photography sub-pages: hero → intro → included → process → portfolio → pricing → FAQ → CTA → related. */
export default function PhotoServicePage({
  lang,
  content,
  crumb,
  gallery,
}: {
  lang: SiteLang;
  content: ServicePageContent;
  /** Last breadcrumb label */
  crumb: string;
  /** The gallery element (kept client-side for lightbox / filters) */
  gallery: ReactNode;
}) {
  const trail = [
    { name: SERVICE_UI[lang].home, path: withLang(lang, "/") },
    { name: PHOTO_CRUMB[lang].photography, path: withLang(lang, "/photography") },
    { name: crumb, path: content.path },
  ];
  const accent = content.hero.accent;
  return (
    <>
      <ServiceJsonLd content={content} trail={trail} />
      <PageHero lang={lang} icon={Camera} {...content.hero} breadcrumb={<Breadcrumbs lang={lang} trail={trail} />} strip={photoStrip(lang)} stripCurrent={content.path} />
      <IntroSection data={content.intro} accent={accent} />
      <IncludedSection data={content.included} accent={accent} />
      <ProcessSection data={content.process} accent={accent} />
      {content.portfolio && (
        <section id="portfolio" className="relative w-full px-2 py-10 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionTitle eyebrow={content.portfolio.eyebrow} title={content.portfolio.heading} accent={accent} />
            {gallery}
          </div>
        </section>
      )}
      <PricingCallout kind={content.path === "/photography/product" ? "product" : content.path === "/photography/property" ? "property" : "event"} lang={lang} accent={accent} />
      <PricingSection lang={lang} data={content.pricing} accent={accent} />
      <RemoteSection data={content.remote} accent={accent} />
      <FaqSection data={content.faq} accent={accent} />
      <FinalCta data={content.finalCta} accent={accent} />
      <RelatedServices lang={lang} items={content.related} />
    </>
  );
}
