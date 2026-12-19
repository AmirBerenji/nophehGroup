import type { ReactNode } from "react";
import { Camera } from "lucide-react";
import PageHero from "../component/motion/PageHero";
import SectionTitle from "../component/motion/SectionTitle";
import ServiceJsonLd from "../component/seo/ServiceJsonLd";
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
} from "../component/sections/ServiceSections";
import type { ServicePageContent } from "../content/types";
import { PHOTO_STRIP } from "../content/strip";

/** Shared layout for the three photography sub-pages: hero → intro → included → process → portfolio → pricing → FAQ → CTA → related. */
export default function PhotoServicePage({
  content,
  crumb,
  gallery,
}: {
  content: ServicePageContent;
  /** Last breadcrumb label */
  crumb: string;
  /** The gallery element (kept client-side for lightbox / filters) */
  gallery: ReactNode;
}) {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Photography", path: "/photography" },
    { name: crumb, path: content.path },
  ];
  const accent = content.hero.accent;
  return (
    <>
      <ServiceJsonLd content={content} trail={trail} />
      <PageHero icon={Camera} {...content.hero} breadcrumb={<Breadcrumbs trail={trail} />} strip={PHOTO_STRIP} stripCurrent={content.path} />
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
      <PricingSection data={content.pricing} accent={accent} />
      <RemoteSection data={content.remote} accent={accent} />
      <FaqSection data={content.faq} accent={accent} />
      <FinalCta data={content.finalCta} accent={accent} />
      <RelatedServices items={content.related} />
    </>
  );
}
