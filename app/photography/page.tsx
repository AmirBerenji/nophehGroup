import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera, ArrowUpRight, MapPin, PartyPopper } from "lucide-react";
import PageHero from "../component/motion/PageHero";
import SectionTitle from "../component/motion/SectionTitle";
import Reveal from "../component/motion/Reveal";

export const metadata: Metadata = {
  title: "Brand Photography",
  description:
    "Professional brand, product, real estate, and event photography from Nofeh Code Studio — images that build trust and make your brand unforgettable.",
  alternates: {
    canonical: "https://www.nofehstudio.com/photography",
  },
  openGraph: {
    title: "Brand Photography | Nofeh Code Studio",
    description:
      "Professional brand, product, real estate, and event photography that build trust and make your brand unforgettable.",
    url: "https://www.nofehstudio.com/photography",
  },
};

export default function PhotographyPage() {
  const features = [
    "Brand & product photography",
    "Real estate & interior shoots",
    "Full event coverage",
    "Fast turnaround & editing",
  ];

  const categories = [
    {
      title: "Product Photography",
      description: "Clean, detail-focused shots that make your products sell themselves.",
      img: "/assets/product.jpg",
      href: "/photography/product",
      icon: Camera,
    },
    {
      title: "Property Photography",
      description: "Real estate and interior photos that highlight every space at its best.",
      img: "/assets/property.jpg",
      href: "/photography/property",
      icon: MapPin,
    },
    {
      title: "Events Photography",
      description: "Candid, high-energy coverage that captures the moments that matter.",
      img: "/assets/events.jpg",
      href: "/photography/event",
      icon: PartyPopper,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Brand Photography"
        icon={Camera}
        titleBefore="Make your brand"
        titleAccent="unforgettable"
        description="Our team specializes in brand, event, real estate, interior design, food, and product photography. We capture the true essence of your brand, creating images that build trust and attract attention — from every detail to the final composition."
        features={features}
        primary={{ label: "Book a Shoot", href: "/#contactus" }}
        secondary={{ label: "View Categories", href: "#categories" }}
        image="/assets/brandphotography.jpg"
        imageAlt="Brand photography"
        accent="#209EBB"
      />

      <section id="categories" className="relative px-4 py-20 sm:px-8 sm:py-28 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow="Explore our work" title="Photography for every occasion" />

          <Reveal variant="up">
            <div className="flex flex-col gap-4 lg:h-[540px] lg:flex-row">
              {categories.map((c, i) => (
                <Link
                  href={c.href}
                  key={c.title}
                  className="fx-tap group relative block h-80 overflow-hidden rounded-3xl border border-white/10 lg:h-auto lg:flex-1 lg:transition-[flex] lg:duration-700 lg:ease-[cubic-bezier(0.16,1,0.3,1)] lg:hover:flex-[2.2]"
                >
                  <Image
                    src={c.img}
                    alt={c.title}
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
                    <p className="mt-1.5 line-clamp-2 max-w-sm text-xs leading-snug text-slate-300 sm:mt-2 sm:text-sm sm:leading-relaxed lg:line-clamp-none lg:translate-y-3 lg:opacity-0 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100 lg:transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {c.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
