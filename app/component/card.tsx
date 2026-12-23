import Image from "next/image";
import Link from "next/link";
import { Camera, Code2, Megaphone, ArrowUpRight, Rocket } from "lucide-react";
import Reveal from "./motion/Reveal";
import Tilt from "./motion/Tilt";
import Counter from "./motion/Counter";
import { HOMES } from "../content/homes";
import { withLang, type SiteLang } from "../lib/lang";

// The first card in HOME.services.cards gets the big slot; the other two are small.
const slots = [
  { span: "lg:col-span-2 lg:row-span-2", big: true },
  { span: "lg:col-span-2", big: false },
  { span: "lg:col-span-2", big: false },
];
// Icon, accent colour and photo focus point depend on the card, not on its slot.
const looks: Record<string, { icon: typeof Camera; accent: string; pos: { big: string; small: string } }> = {
  "/photography": { icon: Camera, accent: "#35c4e6", pos: { big: "30% 25%", small: "50% 20%" } },
  "/webdesign": { icon: Code2, accent: "#4ade80", pos: { big: "60% 30%", small: "60% 35%" } },
  "/marketing": { icon: Megaphone, accent: "#fc8500", pos: { big: "50% 40%", small: "50% 40%" } },
};

export default function Card({ lang = "en" }: { lang?: SiteLang }) {
  const HOME = HOMES[lang];
  const services = HOME.services.cards.map((c, i) => {
    const l = looks[c.href]; // looked up by the English path; the link itself is localized below
    return { ...c, ...slots[i], icon: l.icon, accent: l.accent, pos: slots[i].big ? l.pos.big : l.pos.small };
  });
  const stats = HOME.stats;
  return (
    <section className="relative w-full bg-[#04141c]/70 backdrop-blur-sm" id="service">
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-28 lg:px-10">
        <Reveal className="mb-8 text-center sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4fd0ee] sm:text-sm">
            {HOME.services.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">{HOME.services.heading}</h2>
          <div className="fx-rule mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-[#209EBB] via-green-400 to-[#fc8500]" />
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[260px]">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className={`h-full ${s.span} ${s.big ? "sm:col-span-2" : ""}`}>
              <Tilt className="h-full" max={3}>
                <Link
                  href={withLang(lang, s.href)}
                  className="fx-glow-card fx-sheen fx-tap group glass-hover relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:block md:min-h-[320px] lg:min-h-0"
                >
                  {/* Phones: photo on top, fully visible. md+: photo fills the card and the panel overlays its bottom. */}
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden md:absolute md:inset-0 md:aspect-auto">
                    <Image
                      src={s.img}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      style={{ objectPosition: s.pos }}
                      className="fx-settle object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 hidden bg-gradient-to-t from-[#04141c]/85 via-[#04141c]/10 to-transparent md:block" />
                  </div>

                  <span className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#04141c] md:right-4 md:top-4">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>

                  <div className={`glass-strong rounded-b-3xl p-4 md:absolute md:inset-x-3 md:bottom-3 md:rounded-2xl ${s.big ? "md:p-5" : "md:p-3 lg:p-4"}`}>
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15"
                        style={{ color: s.accent }}
                      >
                        <s.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className={`font-bold leading-tight text-white ${s.big ? "text-lg md:text-xl lg:text-2xl" : "text-lg"}`}>{s.title}</h3>
                    </div>
                    <p className={`mt-2 text-sm leading-relaxed text-slate-200 ${s.big ? "" : "md:line-clamp-2 lg:line-clamp-1"}`}>{s.description}</p>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}

          <div className="grid grid-cols-3 gap-3 sm:col-span-2 sm:gap-4 lg:contents">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={360 + i * 100} className="h-full">
                <div className="glass glass-hover flex h-full min-h-[104px] flex-col justify-between rounded-2xl p-3.5 sm:min-h-[150px] sm:rounded-3xl sm:p-6">
                  <p className="text-3xl font-extrabold text-white sm:text-5xl">
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className={`text-xs font-medium leading-tight text-slate-300 sm:text-sm${lang === "en" ? "" : " [overflow-wrap:anywhere] max-sm:text-[11px]"}`}>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={660} className="h-full sm:col-span-2 lg:col-span-1">
            <Link
              href={withLang(lang, "/#contactus")}
              className="fx-tap group relative flex h-full min-h-[64px] flex-row items-center justify-between gap-3 overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br from-[#209EBB] to-[#1856FF] p-4 shadow-[0_20px_50px_-20px_rgba(24,86,255,0.7)] lg:min-h-[150px] lg:flex-col lg:items-stretch lg:justify-between lg:p-6 transition-transform duration-500 hover:-translate-y-1"
            >
              <Rocket className="h-7 w-7 shrink-0 text-white" aria-hidden />
              <span className="flex items-end justify-between gap-2 text-xl font-bold leading-tight text-white">
                {HOME.services.startProject}
                <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>

        <nav aria-label={HOME.services.photographyLinks.heading} className="mt-8 text-center sm:mt-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 sm:text-sm">
            {HOME.services.photographyLinks.heading}
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {HOME.services.photographyLinks.items.map((l) => (
              <li key={l.href}>
                <Link
                  href={withLang(lang, l.href)}
                  className="glass glass-hover inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                >
                  {l.label}
                  <ArrowUpRight className="h-4 w-4 text-[#4fd0ee]" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
