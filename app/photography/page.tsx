import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera, ArrowUpRight, MapPin, PartyPopper } from "lucide-react";
import PageHero from "../component/motion/PageHero";
import SectionTitle from "../component/motion/SectionTitle";
import Reveal from "../component/motion/Reveal";
import { buildMetadata } from "../lib/seo";
import { PHOTOGRAPHY } from "../content/photography";
import ServiceJsonLd from "../component/seo/ServiceJsonLd";
import { Breadcrumbs, FaqSection, FinalCta, IncludedSection, IntroSection, PricingSection, ProcessSection, RemoteSection, RelatedServices } from "../component/sections/ServiceSections";
import { PHOTO_STRIP } from "../content/strip";

export const metadata: Metadata = buildMetadata({ path: PHOTOGRAPHY.path, ...PHOTOGRAPHY.seo });

export default function PhotographyPage() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Photography", path: "/photography" },
  ];

  const categories: { title: string; alt: string; description: string; img: string; href: string; icon: typeof Camera }[] = [
    {
      title: "Product Photography",
      alt: "Product photography of fountain pens styled on a desk",
      description: "Clean, detail-focused shots that make your products sell themselves.",
      img: "/assets/product.jpg",
      href: "/photography/product",
      icon: Camera,
    },
    {
      title: "Real Estate & Interior Photography",
      alt: "Real estate and interior photography of a bright living room",
      description: "Real estate and interior photos that highlight every space at its best.",
      img: "/assets/property.jpg",
      href: "/photography/property",
      icon: MapPin,
    },
    {
      title: "Event Photography",
      alt: "Event photography of a cultural festival crowd",
      description: "Candid, high-energy coverage that captures the moments that matter.",
      img: "/assets/events.jpg",
      href: "/photography/event",
      icon: PartyPopper,
    },
  ];

  return (
    <>
      <ServiceJsonLd content={PHOTOGRAPHY} trail={trail} />
      <PageHero icon={Camera} {...PHOTOGRAPHY.hero} breadcrumb={<Breadcrumbs trail={trail} />} strip={PHOTO_STRIP} stripCurrent="/photography" />
      <IntroSection data={PHOTOGRAPHY.intro} accent={PHOTOGRAPHY.hero.accent} />

      <section id="categories" className="relative px-4 py-12 sm:px-8 sm:py-28 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow={PHOTOGRAPHY.portfolio?.eyebrow ?? ""} title={PHOTOGRAPHY.portfolio?.heading ?? ""} />

          <Reveal variant="up">
            <div className="flex flex-col gap-4 lg:h-[540px] lg:flex-row">
              {categories.map((c, i) => (
                <Link
                  href={c.href}
                  key={c.title}
                  className="fx-tap group relative block h-60 overflow-hidden sm:h-80 rounded-3xl border border-white/10 lg:h-auto lg:flex-1 lg:transition-[flex] lg:duration-700 lg:ease-[cubic-bezier(0.16,1,0.3,1)] lg:hover:flex-[2.2]"
                >
                  <Image
                    src={c.img}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="fx-settle object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04141c] via-[#04141c]/30 to-transparent" />
                  <div className="absolute inset-0 bg-[#209EBB]/0 transition-colors duration-500 group-hover:bg-[#209EBB]/10" />

                  <span className="absolute left-6 top-6 text-5xl font-black text-white/25">0{i + 1}</span>
                  <span className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 group-hover:rotate-45 group-hover:bg-[#fc8500]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>

                  <div className="glass-strong absolute inset-x-2.5 bottom-2.5 rounded-2xl p-3 sm:inset-x-3 sm:bottom-3 sm:p-6">
                    <div className="flex items-center gap-2.5 sm:block">
                      <c.icon className="h-5 w-5 shrink-0 text-[#4fd0ee] sm:mb-3 sm:h-6 sm:w-6" />
                      <h3 className="text-base font-bold leading-tight text-white sm:text-2xl lg:text-3xl">{c.title}</h3>
                    </div>
                    <p className="mt-1.5 max-w-sm sm:line-clamp-2 text-xs leading-snug text-slate-300 sm:mt-2 sm:text-sm sm:leading-relaxed lg:line-clamp-none lg:translate-y-3 lg:opacity-0 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100 lg:transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {c.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <IncludedSection data={PHOTOGRAPHY.included} accent={PHOTOGRAPHY.hero.accent} />
      <ProcessSection data={PHOTOGRAPHY.process} accent={PHOTOGRAPHY.hero.accent} />
      <PricingSection data={PHOTOGRAPHY.pricing} accent={PHOTOGRAPHY.hero.accent} />
      <RemoteSection data={PHOTOGRAPHY.remote} accent={PHOTOGRAPHY.hero.accent} />
      <FaqSection data={PHOTOGRAPHY.faq} accent={PHOTOGRAPHY.hero.accent} />
      <FinalCta data={PHOTOGRAPHY.finalCta} accent={PHOTOGRAPHY.hero.accent} />
      <RelatedServices items={PHOTOGRAPHY.related} />
    </>
  );
}
