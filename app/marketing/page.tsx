import type { Metadata } from "next";
import { Megaphone, Target, Search, BarChart3, Repeat } from "lucide-react";
import PageHero from "../component/motion/PageHero";
import SectionTitle from "../component/motion/SectionTitle";
import Reveal from "../component/motion/Reveal";
import { buildMetadata } from "../lib/seo";
import { MARKETING } from "../content/marketing";
import ServiceJsonLd from "../component/seo/ServiceJsonLd";
import { Breadcrumbs, FaqSection, FinalCta, IntroSection, PricingSection, ProcessSection, RemoteSection, RelatedServices } from "../component/sections/ServiceSections";

export const metadata: Metadata = buildMetadata({ path: MARKETING.path, ...MARKETING.seo });

export default function MarketingPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Marketing Strategy", path: "/marketing" },
  ];
  const icons = [Search, Target, BarChart3, Repeat];
  const offerings = (MARKETING.included?.items ?? []).map((it, i) => ({ ...it, icon: icons[i % icons.length] }));

  return (
    <>
      <ServiceJsonLd content={MARKETING} trail={trail} />
      <PageHero icon={Megaphone} {...MARKETING.hero} breadcrumb={<Breadcrumbs trail={trail} />} />
      <IntroSection data={MARKETING.intro} accent={MARKETING.hero.accent} />

      <section id="what-we-offer" className="relative w-full overflow-hidden px-4 py-12 sm:px-8 sm:py-28 md:px-16 lg:px-24">
        <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#fc8500]/10 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionTitle eyebrow={MARKETING.included?.eyebrow ?? ""} title={MARKETING.included?.heading ?? ""} accent={MARKETING.hero.accent} />

          <ol className="relative grid grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-6">
            {/* connecting line */}
            <Reveal className="pointer-events-none absolute bottom-0 left-5 top-0 w-px lg:hidden">
              <div className="fx-vline h-full w-full bg-gradient-to-b from-[#fc8500] to-[#209EBB]" />
            </Reveal>
            <Reveal className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px lg:block">
              <div className="fx-rule h-px w-full bg-gradient-to-r from-[#fc8500] via-[#fc8500]/60 to-[#209EBB]" />
            </Reveal>

            {offerings.map((item, i) => (
              <li key={item.title} className="relative pl-14 lg:pl-0 lg:pt-16">
                <span className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#fc8500]/60 sm:h-12 sm:w-12 bg-[#04141c] text-lg font-bold text-[#fc8500] shadow-[0_0_30px_rgba(252,133,0,0.3)]">
                  {i + 1}
                </span>
                <Reveal delay={i * 150} variant="up">
                  <div className="glass glass-hover group rounded-2xl p-4 sm:p-6">
                    <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-[#fc8500]/10 sm:flex text-[#fc8500] transition-colors duration-300 group-hover:bg-[#fc8500] group-hover:text-[#04141c]">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-white sm:mt-4 sm:text-lg">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300 sm:mt-2">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProcessSection data={MARKETING.process} accent={MARKETING.hero.accent} />
      <PricingSection data={MARKETING.pricing} accent={MARKETING.hero.accent} />
      <RemoteSection data={MARKETING.remote} accent={MARKETING.hero.accent} />
      <FaqSection data={MARKETING.faq} accent={MARKETING.hero.accent} />
      <FinalCta data={MARKETING.finalCta} accent={MARKETING.hero.accent} />
      <RelatedServices items={MARKETING.related} />
    </>
  );
}
