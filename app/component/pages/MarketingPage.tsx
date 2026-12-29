import { Megaphone, Target, Search, BarChart3, Repeat } from "lucide-react";
import PricingCallout from "../sections/PricingCallout";
import PageHero from "../motion/PageHero";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import ServiceJsonLd from "../seo/ServiceJsonLd";
import { Breadcrumbs, FaqSection, FinalCta, IntroSection, PricingSection, ProcessSection, RemoteSection, RelatedServices } from "../sections/ServiceSections";
import { SERVICES } from "../../content/services";
import { SERVICE_UI } from "../../content/serviceui";
import { withLang, type SiteLang } from "../../lib/lang";

const SHORT_NAME: Record<SiteLang, string> = { en: "Marketing Strategy", hy: "Մարքեթինգային ռազմավարություն", fa: "استراتژی بازاریابی" };

/** /marketing in one language. English, Armenian and Persian render exactly the same sections. */
export default function MarketingPage({ lang }: { lang: SiteLang }) {
  const content = SERVICES.marketing![lang];
  const accent = content.hero.accent;
  const trail = [
    { name: SERVICE_UI[lang].home, path: withLang(lang, "/") },
    { name: SHORT_NAME[lang], path: content.path },
  ];
  const icons = [Search, Target, BarChart3, Repeat];
  const offerings = (content.included?.items ?? []).map((it, i) => ({ ...it, icon: icons[i % icons.length] }));

  return (
    <>
      <ServiceJsonLd content={content} trail={trail} />
      <PageHero lang={lang} icon={Megaphone} {...content.hero} breadcrumb={<Breadcrumbs lang={lang} trail={trail} />} />
      <IntroSection data={content.intro} accent={accent} />

      <section id="what-we-offer" className="relative w-full overflow-hidden px-4 py-12 sm:px-8 sm:py-28 md:px-16 lg:px-24">
        <div className="pointer-events-none absolute end-0 top-1/3 h-80 w-80 rounded-full bg-[#fc8500]/10 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionTitle eyebrow={content.included?.eyebrow ?? ""} title={content.included?.heading ?? ""} accent={accent} />

          <ol className="relative grid grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-6">
            {/* connecting line */}
            <Reveal className="pointer-events-none absolute bottom-0 start-5 top-0 w-px lg:hidden">
              <div className="fx-vline h-full w-full bg-gradient-to-b from-[#fc8500] to-[#209EBB]" />
            </Reveal>
            <Reveal className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px lg:block">
              <div className="fx-rule h-px w-full bg-gradient-to-r from-[#fc8500] via-[#fc8500]/60 to-[#209EBB] rtl:bg-gradient-to-l" />
            </Reveal>

            {offerings.map((item, i) => (
              <li key={item.title} className="relative ps-14 lg:ps-0 lg:pt-16">
                <span className="absolute start-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#fc8500]/60 sm:h-12 sm:w-12 bg-[#04141c] text-lg font-bold text-[#fc8500] shadow-[0_0_30px_rgba(252,133,0,0.3)]">
                  {lang === "fa" ? String(i + 1).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : i + 1}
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

      <ProcessSection data={content.process} accent={accent} />
      <PricingCallout kind="marketing" lang={lang} accent={accent} />
      <PricingSection data={content.pricing} accent={accent} lang={lang} />
      <RemoteSection data={content.remote} accent={accent} />
      <FaqSection data={content.faq} accent={accent} />
      <FinalCta data={content.finalCta} accent={accent} />
      <RelatedServices items={content.related} lang={lang} />
    </>
  );
}
