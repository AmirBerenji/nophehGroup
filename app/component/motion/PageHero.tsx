import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, type LucideIcon } from "lucide-react";
import Magnetic from "./Magnetic";
import { AnimatedWords } from "./AnimatedText";
import { SERVICE_UI } from "../../content/serviceui";
import type { SiteLang } from "../../lib/lang";

type Cta = { label: string; href: string };

type PageHeroProps = {
  eyebrow: string;
  icon: LucideIcon;
  /** The page's single <h1> */
  h1: string;
  /** Number of trailing H1 words that take the accent colour */
  accentWords?: number;
  /** Slogan under the H1 */
  subtitle: string;
  description: string;
  features: string[];
  primary: Cta;
  secondary: Cta;
  image: string;
  imageAlt: string;
  /** Hex accent color for this page */
  accent: string;
  /** Optional visible breadcrumb rendered above the eyebrow */
  breadcrumb?: ReactNode;
  /** Photo strip shown on phones/tablets (portfolio shots above the fold) */
  strip?: { href: string; label: string; src: string; alt: string }[];
  /** href of the strip item that is the current page */
  stripCurrent?: string;
  /** Page language. Only the small built-in strings and the text direction depend on it. */
  lang?: SiteLang;
};

/** Cinematic full-bleed hero shared by all inner pages. */
export default function PageHero({
  eyebrow,
  icon: Icon,
  h1,
  accentWords = 1,
  subtitle,
  description,
  features,
  primary,
  secondary,
  image,
  imageAlt,
  accent,
  breadcrumb,
  strip,
  stripCurrent,
  lang = "en",
}: PageHeroProps) {
  const ui = SERVICE_UI[lang];
  const words = h1.split(" ");
  const split = Math.max(0, words.length - accentWords);
  const before = words.slice(0, split).join(" ");
  const accented = words.slice(split).join(" ");
  return (
    <section className="relative isolate flex min-h-[70vh] w-full items-center overflow-hidden bg-[#04141c] pt-28 pb-12 fx-grain sm:min-h-[92vh] sm:pt-32 sm:pb-20">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="fx-kenburns -z-30 object-cover"
      />
      <div className="absolute inset-0 -z-20 hidden bg-gradient-to-r from-[#04141c] via-[#04141c]/80 to-[#04141c]/30 rtl:bg-gradient-to-l lg:block" />
      <div className="absolute inset-0 -z-20 bg-[#04141c]/70 lg:hidden" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#04141c] via-transparent to-[#04141c]/60" />
      <div
        className="fx-orb fx-orb-a -z-10 -left-20 top-1/4 h-[420px] w-[420px] opacity-30"
        style={{ background: accent }}
      />
      <div className="fx-orb fx-orb-b -z-10 right-0 bottom-0 h-[360px] w-[360px] bg-[#209EBB]/20" />

      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-8">
        <div className="max-w-2xl text-center lg:text-start">
          {breadcrumb}
          <span
            className="fx-rise !inline-flex items-center gap-2 whitespace-nowrap glass rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest sm:text-sm"
            style={{ animationDelay: "150ms", color: accent }}
          >
            <Icon className="h-4 w-4" />
            {eyebrow}
          </span>

          <h1
            aria-label={h1}
            className="mt-5 text-3xl font-bold leading-[1.1] min-[400px]:text-4xl text-white sm:text-5xl lg:text-6xl [text-shadow:0_4px_40px_rgba(0,0,0,0.5)]"
          >
            {before && (
              <>
                <AnimatedWords text={before} start={150} step={70} />{" "}
              </>
            )}
            <AnimatedWords text={accented} start={150 + split * 70} step={70} style={{ color: accent }} />
          </h1>

          <p
            className="fx-rise !block mt-4 text-lg font-semibold sm:text-xl"
            style={{ animationDelay: "500ms", color: accent }}
          >
            {subtitle}
          </p>

          <p
            className="fx-rise !block mt-4 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg mx-auto lg:mx-0 text-start"
            style={{ animationDelay: "700ms" }}
          >
            {description}
          </p>

          <ul
            className="fx-rise glass max-sm:!hidden !grid mt-6 max-w-xl grid-cols-1 gap-2.5 rounded-2xl p-4 sm:mt-8 sm:grid-cols-2 sm:gap-3 sm:p-5 mx-auto lg:mx-0"
            style={{ animationDelay: "1100ms" }}
          >
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-start text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accent }} />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div
            className="fx-rise !flex mt-7 flex-col gap-3 sm:mt-10 sm:gap-4 sm:flex-row justify-center lg:justify-start"
            style={{ animationDelay: "1300ms" }}
          >
            <Magnetic>
              <Link
                href={primary.href}
                className="group inline-flex items-center justify-center gap-2 min-h-12 rounded-full px-7 py-3.5 font-semibold text-[#04141c] shadow-lg transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ background: accent, boxShadow: `0 10px 30px ${accent}55` }}
              >
                {primary.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </Link>
            </Magnetic>
            <a
              href={secondary.href}
              className="inline-flex items-center justify-center rounded-full glass min-h-12 rounded-full px-7 py-3.5 font-semibold text-white transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-0.5 hover:border-white active:scale-[0.98]"
            >
              {secondary.label}
            </a>
          </div>
          {strip && strip.length > 0 && (
            <nav aria-label={ui.stripAria} className="mt-8 lg:hidden">
              <ul className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:-mx-10 sm:px-10">
                {strip.map((it, i) => (
                  <li key={it.href} className="w-[68%] shrink-0 snap-center sm:w-[42%]">
                    <Link
                      href={it.href}
                      aria-current={it.href === stripCurrent ? "page" : undefined}
                      className={`relative block aspect-[4/3] overflow-hidden rounded-2xl border ${it.href === stripCurrent ? "border-white/70" : "border-white/20"}`}
                    >
                      <Image src={it.src} alt={it.alt} fill priority={i === 0} sizes="(min-width: 640px) 42vw, 68vw" quality={75} className="object-cover" />
                      <span className="absolute bottom-2 start-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-black/60 px-3 py-1 text-start text-xs font-semibold text-white backdrop-blur-sm">{it.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 sm:flex">
        {ui.scroll}
        <span className="fx-scroll-line relative block h-10 w-px overflow-hidden bg-white/20" />
      </div>
    </section>
  );
}
