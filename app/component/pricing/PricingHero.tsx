import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Globe, MapPin, TrendingUp } from "lucide-react";
import Magnetic from "../motion/Magnetic";
import { AnimatedWords } from "../motion/AnimatedText";
import { Breadcrumbs } from "../sections/ServiceSections";
import type { PricingText } from "../../content/pricing";
import type { SiteLang } from "../../lib/lang";

const ACCENT = "#4fd0ee";

/** Same hero pattern as /webdesign (photo, grain, orbs, word-by-word H1, rise-in copy), shorter, with one compact visual. */
export default function PricingHero({ t, lang, trail, consultationHref }: { t: PricingText["hero"]; lang: SiteLang; trail: { name: string; path: string }[]; consultationHref: string }) {
  const words = t.h1.split(" ");
  const split = Math.max(0, words.length - t.accentWords);
  const before = words.slice(0, split).join(" ");
  const accented = words.slice(split).join(" ");
  const icons = [Globe, Camera, TrendingUp];
  return (
    <section className="relative isolate flex w-full items-center overflow-hidden bg-[#04141c] pb-12 pt-28 fx-grain sm:pb-16 sm:pt-32 lg:min-h-[78vh]">
      <Image src={t.image} alt="" fill priority sizes="100vw" className="fx-kenburns -z-30 object-cover" />
      <div className="absolute inset-0 -z-20 hidden bg-gradient-to-r from-[#04141c] via-[#04141c]/85 to-[#04141c]/40 rtl:bg-gradient-to-l lg:block" />
      <div className="absolute inset-0 -z-20 bg-[#04141c]/75 lg:hidden" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#04141c] via-transparent to-[#04141c]/60" />
      <div className="fx-orb fx-orb-a -z-10 -left-20 top-1/4 h-[380px] w-[380px] opacity-30" style={{ background: "#209EBB" }} />
      <div className="fx-orb fx-orb-b -z-10 bottom-0 right-0 h-[340px] w-[340px] bg-[#fc8500]/20" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-8">
        <div className="text-center lg:text-start">
          <Breadcrumbs lang={lang} trail={trail} />
          <span
            className="fx-rise !inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide glass sm:text-sm"
            style={{ animationDelay: "150ms", color: ACCENT }}
          >
            <MapPin className="h-4 w-4" aria-hidden />
            {t.market}
          </span>

          <h1 aria-label={t.h1} className="mt-5 text-3xl font-bold leading-[1.1] text-white min-[400px]:text-4xl sm:text-5xl lg:text-6xl [text-shadow:0_4px_40px_rgba(0,0,0,0.5)]">
            {before && (
              <>
                <AnimatedWords text={before} start={150} step={70} />{" "}
              </>
            )}
            <AnimatedWords text={accented} start={150 + split * 70} step={70} style={{ color: ACCENT }} />
          </h1>

          <p className="fx-rise !block mt-4 text-lg font-semibold sm:text-xl" style={{ animationDelay: "500ms", color: "#fc8500" }}>
            {t.subtitle}
          </p>
          <p className="fx-rise !block mx-auto mt-4 max-w-xl text-start text-base leading-relaxed text-slate-200/90 sm:text-lg lg:mx-0" style={{ animationDelay: "700ms" }}>
            {t.description}
          </p>

          <div className="fx-rise !flex mt-7 flex-col justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4 lg:justify-start" style={{ animationDelay: "1000ms" }}>
            <Magnetic>
              <Link
                href="#websites"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#209EBB] px-7 py-3.5 font-semibold text-[#04141c] shadow-lg shadow-[#209EBB]/30 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                {t.primary}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
              </Link>
            </Magnetic>
            <a
              href={consultationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3.5 font-semibold text-white transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white active:scale-[0.98]"
            >
              {t.secondary}
            </a>
          </div>
        </div>

        {/* compact visual: a site, its product photo and growth */}
        <div className="fx-rise relative mx-auto hidden w-full max-w-md lg:block" style={{ animationDelay: "900ms" }} aria-hidden>
          <div className="glass relative rounded-3xl p-4">
            <div className="flex items-center gap-1.5 pb-3">
              <i className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <i className="h-2.5 w-2.5 rounded-full bg-white/10" />
              <span className="ms-3 h-2 w-24 rounded-full bg-white/15" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-xl">
                <Image src="/assets/images/product/product5.jpg" alt="" fill sizes="240px" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image src="/assets/images/product/product2.jpg" alt="" fill sizes="120px" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image src="/assets/images/product/product9.jpg" alt="" fill sizes="120px" className="object-cover" />
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <span className="h-8 flex-1 rounded-full bg-[#fc8500]" />
              <span className="h-8 w-20 rounded-full bg-white/15" />
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {t.chips.map((c, i) => {
              const Icon = icons[i];
              return (
                <li key={c} className="glass-strong flex items-center gap-2 rounded-full py-1.5 pe-4 ps-2 text-sm font-semibold text-white">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#209EBB]/25 text-[#4fd0ee]">
                    <Icon className="h-4 w-4" />
                  </span>
                  {c}
                </li>
              );
            })}
          </ul>
        </div>

        {/* chips on small screens */}
        <ul className="-mt-4 flex flex-wrap justify-center gap-2 lg:hidden" aria-hidden>
          {t.chips.map((c, i) => {
            const Icon = icons[i];
            return (
              <li key={c} className="glass flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-100">
                <Icon className="h-4 w-4 text-[#4fd0ee]" />
                {c}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
