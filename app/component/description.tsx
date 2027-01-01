import Image from "next/image";
import Reveal from "./motion/Reveal";
import { HOMES } from "../content/homes";
import type { SiteLang } from "../lib/lang";

export default function Description({ lang = "en" }: { lang?: SiteLang }) {
  const HOME = HOMES[lang];
  return (
    <section className="relative overflow-hidden bg-[#04141c]/70 py-12 text-white backdrop-blur-sm sm:py-28" id="about">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#209EBB]/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#fc8500]/10 blur-[120px]" />

      <div className="container relative mx-auto grid grid-cols-1 items-center gap-10 px-6 md:grid-cols-2 md:items-stretch md:gap-12 md:px-10 lg:px-16">
        <Reveal variant="left" className="glass flex flex-col justify-center rounded-3xl p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4fd0ee] sm:text-sm">
            {HOME.about.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
            {HOME.about.heading.replace(HOME.about.accent, "")}<span className="text-[#4fd0ee]">{HOME.about.accent}</span>
          </h2>
          <div className="fx-rule mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#209EBB] to-[#fc8500]" />
          {HOME.about.body.split("\n\n").map((p) => (
            <p key={p} className="mt-5 text-start text-base leading-relaxed text-slate-300 md:text-lg">
              {p}
            </p>
          ))}
          <p className="mt-5 text-start text-base font-semibold leading-relaxed text-white md:text-lg">{HOME.about.closing}</p>
          <p dir="ltr" lang="en" className="mt-5 flex flex-wrap gap-x-2 text-start text-sm font-extrabold tracking-wider sm:text-base rtl:justify-end">
            <span className="text-[#209EBB]">{HOME.about.slogan[0]}</span>
            <span className="text-white">{HOME.about.slogan[1]}</span>
            <span className="text-[#fc8500]">{HOME.about.slogan[2]}</span>
          </p>
        </Reveal>

        <Reveal variant="curtain" delay={150} className="relative md:flex">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[#209EBB]/30 to-[#fc8500]/25 blur-3xl" />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/20 shadow-2xl md:aspect-auto md:min-h-[420px] md:flex-1">
            <Image
              src={HOME.about.image}
              alt={HOME.about.imageAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              quality={75}
              priority={false}
              className="object-cover object-[50%_25%] transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
            />
          </div>
        </Reveal>

      </div>
    </section>
  );
}
