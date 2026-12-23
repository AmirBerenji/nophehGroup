import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedLetters, AnimatedWords } from "./motion/AnimatedText";
import { HOMES } from "../content/homes";
import type { SiteLang } from "../lib/lang";

export default function BannerMainPage({ lang = "en" }: { lang?: SiteLang }) {
  const HOME = HOMES[lang];
  return (
    <section
      className="relative h-screen w-full bg-transparent flex flex-col justify-center items-center text-center md:text-start overflow-hidden"
      id="home"
    >
      <div className="fx-parallax-fade text-slate-100 px-6 md:px-16 lg:px-40 will-change-transform">
        <span
          className={`fx-rise glass !inline-flex items-center gap-2.5 ${lang === "en" ? "whitespace-nowrap" : "max-w-full"} rounded-full px-4 py-1.5 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wider sm:tracking-widest text-slate-100/80`}
          style={{ animationDelay: "200ms" }}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fc8500] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fc8500]" />
          </span>
          {HOME.hero.pill}
        </span>

        {/* Logo lockup: decorative, not a heading. The one H1 below carries the keywords. */}
        <p aria-hidden="true" translate="no" {...(lang === "en" ? {} : { dir: "ltr" as const })} className={`mt-6 font-bold${lang === "fa" ? " md:text-right" : ""} [text-shadow:0_4px_40px_rgba(0,0,0,0.5)]`}>
          <span className="text-4xl text-[#209EBB] tracking-tight md:text-6xl lg:text-7xl">
            <AnimatedLetters text={HOME.hero.brandLine.brand} start={150} step={80} />
          </span>{" "}
          <span className="text-xl text-[#fc8500] md:text-3xl lg:text-4xl">
            <AnimatedLetters text={HOME.hero.brandLine.rest} start={650} step={40} />
          </span>
        </p>

        <h1
          aria-label={HOME.hero.h1}
          className="mt-4 font-bold text-lg leading-tight text-white sm:text-xl md:text-2xl lg:text-3xl [text-shadow:0_4px_40px_rgba(0,0,0,0.5)]"
        >
          <AnimatedWords text={HOME.hero.h1} start={300} step={55} />
        </h1>

        <p
          className="fx-rise !block mt-5 text-lg font-semibold text-[#ffa733] md:text-xl lg:text-2xl [text-shadow:0_2px_14px_rgba(0,0,0,0.9),0_0_2px_rgba(0,0,0,0.8)]"
          style={{ animationDelay: "900ms" }}
        >
          {HOME.hero.subtitle}
        </p>


        <div
          className="fx-rise !flex mt-6 flex-col sm:flex-row gap-3 sm:mt-10 sm:gap-4 justify-center md:justify-start"
          style={{ animationDelay: "1100ms" }}
        >
          <Link
            href={HOME.hero.primary.href}
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#17809a] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#209EBB]/30 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:bg-[#fc8500] hover:shadow-[#fc8500]/40 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            {HOME.hero.primary.label}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
          <Link
            href={HOME.hero.secondary.href}
            className="glass inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3.5 font-semibold text-slate-100 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:border-[#fc8500] hover:text-[#fc8500] hover:-translate-y-0.5 active:scale-[0.98]"
          >
            {HOME.hero.secondary.label}
          </Link>
        </div>
      </div>

      <Link
        href="#about"
        aria-label={HOME.hero.scrollAria}
        className="absolute bottom-8 hidden md:flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-slate-100/60 hover:text-slate-100 transition-colors"
      >
        {HOME.hero.scroll}
        <span className="fx-scroll-line relative block h-12 w-px overflow-hidden bg-white/20" />
      </Link>
    </section>
  );
}
