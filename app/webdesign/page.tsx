import type { Metadata } from "next";
import Image from "next/image";
import { Code2 } from "lucide-react";
import PageHero from "../component/motion/PageHero";
import SectionTitle from "../component/motion/SectionTitle";
import Reveal from "../component/motion/Reveal";
import Counter from "../component/motion/Counter";
import DemoAccordion from "./DemoAccordion";
import { buildMetadata } from "../lib/seo";
import { WEBDESIGN } from "../content/webdesign";
import { SITE } from "../config/site";
import ServiceJsonLd from "../component/seo/ServiceJsonLd";
import { FaqSection, FinalCta, IncludedSection, IntroSection, PricingSection, ProcessSection, RemoteSection, RelatedServices } from "../component/sections/ServiceSections";

export const metadata: Metadata = buildMetadata({ path: WEBDESIGN.path, ...WEBDESIGN.seo });

export default function WebDesignPage() {
  // Sample customer data - replace with your actual customer logos and URLs
  const customers = [
    { id: 1, name: "El rincon del sabor", logo: "/assets/images/customer/elrincon.png", url: "https://elrincondsabor.es/" },
    { id: 2, name: "Kidoo Hub", logo: "/assets/images/customer/kidoohub.png", url: "https://kidoohub.com/en" },
    { id: 3, name: "Maral Amirkian", logo: "/assets/images/customer/maral.png", url: "https://maralamirkian.com/" },
    { id: 4, name: "Findo hub", logo: "/assets/images/customer/findo.png", url: "https://findohub.com/" },
    { id: 5, name: "Pety hub", logo: "/assets/images/customer/petyhub.png", url: "https://petyhub.com/" },
    { id: 6, name: "AURELIE", logo: "/assets/images/customer/aurelie.png", url: "https://bridal-inky.vercel.app/" },
    { id: 7, name: "Solace", logo: "/assets/images/customer/solace.png", url: "https://solace-livid-five.vercel.app/" },
    { id: 8, name: "Movement", logo: "/assets/images/customer/movement.png", url: "https://movement.college/crm" },
  ];

  const logoTile = (c: (typeof customers)[number], hidden = false) => (
    <a
      key={`${c.id}-${hidden}`}
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${c.name}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group mx-3 flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white p-4 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-2 hover:border-green-400/60 hover:shadow-[0_20px_40px_rgba(74,222,128,0.2)] sm:h-32 sm:w-32"
    >
      <Image
        src={c.logo}
        alt={`${c.name} website logo`}
        width={150}
        height={150}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
      />
    </a>
  );

  return (
    <>
      <ServiceJsonLd content={WEBDESIGN} />
      <PageHero icon={Code2} {...WEBDESIGN.hero} />
      <IntroSection data={WEBDESIGN.intro} accent={WEBDESIGN.hero.accent} />
      <IncludedSection data={WEBDESIGN.included} accent={WEBDESIGN.hero.accent} />
      <ProcessSection data={WEBDESIGN.process} accent={WEBDESIGN.hero.accent} />

      <DemoAccordion />

      <section id="our-clients" className="relative w-full overflow-hidden px-4 py-12 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[60%] -translate-x-1/2 rounded-full bg-green-400/10 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl">
          <SectionTitle eyebrow="Trusted by" title="Brands we've helped grow online" accent="#4ade80" />

          <Reveal variant="scale" className="glass mx-auto mb-8 w-fit rounded-3xl px-10 py-5 text-center sm:mb-14 sm:px-12 sm:py-8">
            <p className="text-5xl font-extrabold text-white sm:text-7xl">
              <Counter to={SITE.stats.clientWebsites} suffix="+" />
            </p>
            <p className="mt-2 text-sm uppercase tracking-widest text-slate-400">Client websites live</p>
          </Reveal>
        </div>

        <div className="fx-marquee relative">
          <div className="fx-marquee-track">
            {customers.map((c) => logoTile(c))}
            {customers.map((c) => logoTile(c, true))}
          </div>
        </div>
      </section>

      <PricingSection data={WEBDESIGN.pricing} accent={WEBDESIGN.hero.accent} />
      <RemoteSection data={WEBDESIGN.remote} accent={WEBDESIGN.hero.accent} />
      <FaqSection data={WEBDESIGN.faq} accent={WEBDESIGN.hero.accent} />
      <FinalCta data={WEBDESIGN.finalCta} accent={WEBDESIGN.hero.accent} />
      <RelatedServices items={WEBDESIGN.related} />
    </>
  );
}
