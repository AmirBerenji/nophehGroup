import Image from "next/image";
import { Camera, Check } from "lucide-react";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import Amd from "./Amd";
import { PHOTO, PHOTO_IDS } from "../../content/pricing.data";
import { fill, whatsappLink } from "../../lib/pricing";
import type { PricingText } from "../../content/pricing";
import type { SiteLang } from "../../lib/lang";

const SHOTS = [
  "/assets/images/product/product1.jpg",
  "/assets/images/product/product2.jpg",
  "/assets/images/product/product3.jpg",
  "/assets/images/product/product5.jpg",
];

/** Compact editorial layout: a photo mosaic beside three price lines (deliberately not three cards like the websites). */
export default function PhotographyPricing({ t, lang, enquiry }: { t: PricingText["photography"]; lang: SiteLang; enquiry: string }) {
  const book = whatsappLink(fill(enquiry, { item: t.heading }));
  return (
    <section id="photography" className="relative w-full overflow-hidden px-4 py-12 sm:px-8 sm:py-24 md:px-16 lg:px-24">
      <div className="pointer-events-none absolute end-0 top-1/3 h-80 w-80 rounded-full bg-[#fc8500]/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow={t.eyebrow} title={t.heading} accent="#209EBB" />
        <p className="-mt-4 mb-8 text-center text-base text-slate-300 sm:-mt-8 sm:mb-12 sm:text-lg">{t.text}</p>

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal variant={lang === "fa" ? "right" : "left"}>
            <div className="grid grid-cols-6 grid-rows-[auto_auto] gap-3">
              {SHOTS.map((src, i) => (
                <div
                  key={src}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 ${i === 0 ? "col-span-4 aspect-[4/3]" : i === 1 ? "col-span-2 aspect-[3/4]" : i === 2 ? "col-span-2 aspect-[3/4]" : "col-span-4 aspect-[4/3]"}`}
                >
                  <Image
                    src={src}
                    alt={t.galleryAlt[i]}
                    fill
                    sizes="(min-width: 1024px) 28vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            <ul className="space-y-3">
              {PHOTO_IDS.map((id, i) => {
                const p = t.plans[id];
                return (
                  <li key={id}>
                    <Reveal delay={i * 120} variant="up">
                      <div className="glass glass-hover rounded-2xl p-5 sm:p-6">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                            <Camera className="h-5 w-5 text-[#209EBB]" aria-hidden />
                            {p.name}
                          </h3>
                          <Amd value={PHOTO[id].price} lang={lang} className="text-2xl font-extrabold text-[#4fd0ee] sm:text-3xl" />
                        </div>
                        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-200">
                          {p.items.map((it) => (
                            <li key={it} className="flex items-center gap-1.5">
                              <Check className="h-4 w-4 shrink-0 text-[#fc8500]" aria-hidden />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm text-slate-400">{t.note}</p>
            <a
              href={book}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#fc8500] px-7 py-3 font-semibold text-[#04141c] shadow-lg shadow-[#fc8500]/25 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#ff9a26] active:scale-[0.98]"
            >
              {t.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
