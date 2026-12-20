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

  const categories: { title: string; alt: string; description: string; img: string; pos: string; href: string; icon: typeof Camera }[] = [
    {
      title: "Product Photography",
      alt: "Product photography of fountain pens styled on a desk",
      description: "Clean, detail-focused shots that make your products sell themselves.",
      img: "/assets/product.jpg",
      pos: "35% 50%",
      href: "/photography/product",
      icon: Camera,
    },
    {
      title: "Real Estate & Interior Photography",
      alt: "Real estate and interior photography of a bright living room",
      description: "Real estate and interior photos that highlight every space at its best.",
      img: "/assets/property.jpg",
      pos: "40% 50%",
      href: "/photography/property",
      icon: MapPin,
    },
    {
      title: "Event Photography",
      alt: "Event photography of a cultural festival crowd",
      description: "Candid, high-energy coverage that captures the moments that matter.",
      img: "/assets/events.jpg",
      pos: "38% 50%",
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

                  <span className="absolute left-4 top-3 text-4xl font-black text-white/60 [text-shadow:0_2px_10px_rgba(0,0,0,0.6)] md:left-6 md:top-6 md:text-5xl md:text-white/25">0{i + 1}</span>
                  <span className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 group-hover:rotate-45 group-hover:bg-[#fc8500] md:right-6 md:top-6">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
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
