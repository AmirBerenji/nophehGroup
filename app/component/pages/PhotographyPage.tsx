import Image from "next/image";
import PricingCallout from "../sections/PricingCallout";
import Link from "next/link";
import { Camera, ArrowUpRight, MapPin, PartyPopper } from "lucide-react";
import PageHero from "../motion/PageHero";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import ServiceJsonLd from "../seo/ServiceJsonLd";
import { Breadcrumbs, FaqSection, FinalCta, IncludedSection, IntroSection, PricingSection, ProcessSection, RemoteSection, RelatedServices } from "../sections/ServiceSections";
import { SERVICES } from "../../content/services";
import { SERVICE_UI } from "../../content/serviceui";
import { PHOTO_CARDS, PHOTO_CRUMB } from "../../content/photoui";
import { photoStrip } from "../../content/strip";
import { withLang, type SiteLang } from "../../lib/lang";

/** /photography (overview) in one language. */
export default function PhotographyPage({ lang }: { lang: SiteLang }) {
  const content = SERVICES.photography![lang];
  const accent = content.hero.accent;
  const trail = [
    { name: SERVICE_UI[lang].home, path: withLang(lang, "/") },
    { name: PHOTO_CRUMB[lang].photography, path: content.path },
  ];
  const t = PHOTO_CARDS[lang];
  const categories = [
    { ...t.product, img: "/assets/product.jpg", pos: "35% 50%", href: withLang(lang, "/photography/product"), icon: Camera },
    { ...t.property, img: "/assets/property.jpg", pos: "40% 50%", href: withLang(lang, "/photography/property"), icon: MapPin },
    { ...t.event, img: "/assets/events.jpg", pos: "38% 50%", href: withLang(lang, "/photography/event"), icon: PartyPopper },
  ];
  const num = (n: number) => (lang === "fa" ? String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : String(n));

  return (
    <>
      <ServiceJsonLd content={content} trail={trail} />
      <PageHero lang={lang} icon={Camera} {...content.hero} breadcrumb={<Breadcrumbs lang={lang} trail={trail} />} strip={photoStrip(lang)} stripCurrent={content.path} />
      <IntroSection data={content.intro} accent={accent} />

      <section id="categories" className="relative px-4 py-12 sm:px-8 sm:py-28 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow={content.portfolio?.eyebrow ?? ""} title={content.portfolio?.heading ?? ""} />

          <Reveal variant="up">
            <div className="flex flex-col gap-4 lg:h-[540px] lg:flex-row">
              {categories.map((c, i) => (
                <Link
                  href={c.href}
                  key={c.href}
                  className="fx-tap group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:block md:h-72 lg:h-auto lg:flex-1 lg:transition-[flex] lg:duration-700 lg:ease-[cubic-bezier(0.16,1,0.3,1)] lg:hover:flex-[2.2]"
                >
                  {/* Phones: photo fully visible on top, text underneath. md+: text overlays the photo. */}
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden md:absolute md:inset-0 md:aspect-auto">
                    <Image
                      src={c.img}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      style={{ objectPosition: c.pos }}
                      className="fx-settle object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 hidden bg-gradient-to-t from-[#04141c] via-[#04141c]/30 to-transparent md:block" />
                    <div className="absolute inset-0 bg-[#209EBB]/0 transition-colors duration-500 group-hover:bg-[#209EBB]/10" />
                  </div>

                  <span className="absolute start-4 top-3 text-4xl font-black text-white/60 [text-shadow:0_2px_10px_rgba(0,0,0,0.6)] md:start-6 md:top-6 md:text-5xl md:text-white/25">0{num(i + 1)}</span>
                  <span className="absolute end-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 group-hover:rotate-45 group-hover:bg-[#fc8500] md:end-6 md:top-6">
                    <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
                  </span>

                  <div className="glass-strong rounded-b-3xl p-4 md:absolute md:inset-x-3 md:bottom-3 md:rounded-2xl md:p-5 lg:p-6">
                    <div className="flex items-center gap-2.5 md:block">
                      <c.icon className="h-5 w-5 shrink-0 text-[#4fd0ee] md:mb-3 md:h-6 md:w-6" aria-hidden />
                      <h3 className="text-lg font-bold leading-tight text-white md:text-2xl lg:text-3xl">{c.title}</h3>
                    </div>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300 lg:translate-y-3 lg:opacity-0 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100 lg:transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {c.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <IncludedSection data={content.included} accent={accent} />
      <ProcessSection data={content.process} accent={accent} />
      <PricingCallout kind="photography" lang={lang} accent={accent} />
      <PricingSection lang={lang} data={content.pricing} accent={accent} />
      <RemoteSection data={content.remote} accent={accent} />
      <FaqSection data={content.faq} accent={accent} />
      <FinalCta data={content.finalCta} accent={accent} />
      <RelatedServices lang={lang} items={content.related} />
    </>
  );
}
