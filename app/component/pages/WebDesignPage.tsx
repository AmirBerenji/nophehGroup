import Image from "next/image";
import PricingCallout from "../sections/PricingCallout";
import { Code2 } from "lucide-react";
import PageHero from "../motion/PageHero";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import Counter from "../motion/Counter";
import DemoAccordion from "../webdemo/DemoAccordion";
import { SITE } from "../../config/site";
import ServiceJsonLd from "../seo/ServiceJsonLd";
import { Breadcrumbs, FaqSection, FinalCta, IncludedSection, IntroSection, PricingSection, ProcessSection, RemoteSection, RelatedServices } from "../sections/ServiceSections";
import { SERVICES } from "../../content/services";
import { DEMO_TEXT } from "../../content/webdemo";
import { SERVICE_UI } from "../../content/serviceui";
import { withLang, type SiteLang } from "../../lib/lang";

// Sample customer data - replace with your actual customer logos and URLs
const customers: { id: number; name: string; logo: string; url?: string; demo?: boolean }[] = [
  { id: 1, name: "El rincon del sabor", logo: "/assets/images/customer/elrincon.png", url: "https://elrincondsabor.es/" },
  { id: 2, name: "Kidoo Hub", logo: "/assets/images/customer/kidoohub.png", url: "https://kidoohub.com/en" },
  { id: 3, name: "Maral Amirkian", logo: "/assets/images/customer/maral.png", url: "https://maralamirkian.com/" },
  { id: 4, name: "Findo hub", logo: "/assets/images/customer/findo.png", url: "https://findohub.com/" },
  { id: 5, name: "Pety hub", logo: "/assets/images/customer/petyhub.png", url: "https://petyhub.com/" },
  { id: 6, name: "AURELIE", logo: "/assets/images/customer/aurelie.png", url: "https://bridal-inky.vercel.app/" },
  { id: 7, name: "Solace", logo: "/assets/images/customer/solace.png", url: "https://solace-livid-five.vercel.app/" },
  { id: 8, name: "Movement", logo: "/assets/images/customer/movement.png", url: "https://movement.college/crm" },
  { id: 9, name: "Balmart", logo: "/assets/images/customer/balmart.png", url: "https://belmart.vercel.app/en" },
  // No website address supplied yet: shown as a logo only. Add `url` to make the tile a link.
  { id: 10, name: "Packovela", logo: "/assets/images/customer/packovela.svg" },
];

/** /webdesign in one language. English, Armenian and Persian render exactly the same sections. */
export default function WebDesignPage({ lang }: { lang: SiteLang }) {
  const content = SERVICES.webdesign![lang];
  const ui = SERVICE_UI[lang];
  const t = DEMO_TEXT[lang].clients;
  const accent = content.hero.accent;
  // Visible and structured-data breadcrumb: Home / the short name of this service.
  const shortName = { en: "Website & Mobile App Design", hy: "Կայքեր և բջջային հավելվածներ", fa: "طراحی سایت و اپلیکیشن موبایل" }[lang];
  const trail = [
    { name: ui.home, path: withLang(lang, "/") },
    { name: shortName, path: content.path },
  ];

  const logoTile = (c: (typeof customers)[number], hidden = false) => {
    const Tag = c.url ? "a" : "div";
    const link = c.url ? { href: c.url, target: "_blank", rel: "noopener noreferrer", "aria-label": c.demo ? t.visitDemo(c.name) : t.visit(c.name), tabIndex: hidden ? -1 : undefined } : {};
    return (
    <Tag
      key={`${c.id}-${hidden}`}
      {...link}
      aria-hidden={hidden || undefined}
      className="group relative mx-3 flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white p-4 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-2 hover:border-green-400/60 hover:shadow-[0_20px_40px_rgba(74,222,128,0.2)] sm:h-32 sm:w-32"
    >
      <Image
        src={c.logo}
        alt={t.logoAlt(c.name)}
        width={150}
        height={150}
        unoptimized={c.logo.endsWith(".svg")}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
      />
      {c.demo && (
        <span className="absolute bottom-1.5 end-1.5 rounded-full bg-[#04141c] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
          {t.demoTag}
        </span>
      )}
    </Tag>
    );
  };

  return (
    <>
      <ServiceJsonLd content={content} trail={trail} />
      <PageHero lang={lang} icon={Code2} {...content.hero} breadcrumb={<Breadcrumbs lang={lang} trail={trail} />} />
      <IntroSection data={content.intro} accent={accent} />
      <IncludedSection data={content.included} accent={accent} />
      <ProcessSection data={content.process} accent={accent} />

      <DemoAccordion lang={lang} />

      <section id="our-clients" className="relative w-full overflow-hidden px-4 py-12 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[60%] -translate-x-1/2 rounded-full bg-green-400/10 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionTitle eyebrow={t.eyebrow} title={t.title} accent="#4ade80" />

          <Reveal variant="scale" className="glass mx-auto mb-8 w-fit rounded-3xl px-10 py-5 text-center sm:mb-14 sm:px-12 sm:py-8">
            <p className="text-5xl font-extrabold text-white sm:text-7xl" dir="ltr">
              <Counter to={SITE.stats.clientWebsites} suffix="+" />
            </p>
            <p className="mt-2 text-sm uppercase tracking-widest text-slate-400">{t.counter}</p>
          </Reveal>
        </div>

        <div className="fx-marquee relative" dir="ltr">
          <div className="fx-marquee-track">
            {customers.map((c) => logoTile(c))}
            {customers.map((c) => logoTile(c, true))}
          </div>
        </div>
        {customers.some((c) => c.demo) && <p className="mx-auto mt-6 max-w-xl px-6 text-center text-xs text-slate-400">{t.note}</p>}
      </section>

      <PricingCallout kind="webdesign" lang={lang} accent={accent} />
      <PricingSection data={content.pricing} accent={accent} lang={lang} />
      <RemoteSection data={content.remote} accent={accent} />
      <FaqSection data={content.faq} accent={accent} />
      <FinalCta data={content.finalCta} accent={accent} />
      <RelatedServices items={content.related} lang={lang} />
    </>
  );
}
