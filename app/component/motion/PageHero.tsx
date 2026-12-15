import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, type LucideIcon } from "lucide-react";
import Magnetic from "./Magnetic";

type Cta = { label: string; href: string };

type PageHeroProps = {
  eyebrow: string;
  icon: LucideIcon;
  titleBefore: string;
  titleAccent: string;
  description: string;
  features: string[];
  primary: Cta;
  secondary: Cta;
  image: string;
  imageAlt: string;
  /** Hex accent color for this page */
  accent: string;
};

/** Words that rise in one after another (pure CSS, server-rendered). */
function Words({ text, start, accent }: { text: string; start: number; accent?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          className="fx-rise mr-[0.25em]"
          style={{ animationDelay: `${start + i * 90}ms`, color: accent }}
        >
          {w}
        </span>
      ))}
    </>
  );
}

/** Cinematic full-bleed hero shared by all inner pages. */
export default function PageHero({
  eyebrow,
  icon: Icon,
  titleBefore,
  titleAccent,
  description,
  features,
  primary,
  secondary,
  image,
  imageAlt,
  accent,
}: PageHeroProps) {
  const beforeCount = titleBefore.split(" ").length;
  return (
    <section className="relative isolate flex min-h-[92vh] w-full items-center overflow-hidden bg-[#04141c] pt-32 pb-20 fx-grain">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="fx-kenburns -z-30 object-cover"
      />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#04141c] via-[#04141c]/80 to-[#04141c]/30" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#04141c] via-transparent to-[#04141c]/60" />
      <div
        className="fx-orb fx-orb-a -z-10 -left-20 top-1/4 h-[420px] w-[420px] opacity-30"
        style={{ background: accent }}
      />
      <div className="fx-orb fx-orb-b -z-10 right-0 bottom-0 h-[360px] w-[360px] bg-[#209EBB]/20" />

      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-8">
        <div className="max-w-2xl text-center lg:text-left">
          <span
            className="fx-rise !inline-flex items-center gap-2 whitespace-nowrap glass rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest sm:text-sm"
            style={{ animationDelay: "150ms", color: accent }}
          >
            <Icon className="h-4 w-4" />
            {eyebrow}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl [text-shadow:0_4px_40px_rgba(0,0,0,0.5)]">
            <Words text={titleBefore} start={350} />
            <Words text={titleAccent} start={350 + beforeCount * 90} accent={accent} />
          </h1>

          <p
            className="fx-rise !block mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg mx-auto lg:mx-0 text-left"
            style={{ animationDelay: "900ms" }}
          >
            {description}
          </p>

          <ul
            className="fx-rise glass !grid mt-8 max-w-xl grid-cols-1 gap-3 rounded-2xl p-5 sm:grid-cols-2 mx-auto lg:mx-0"
            style={{ animationDelay: "1100ms" }}
          >
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-left text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accent }} />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div
            className="fx-rise !flex mt-10 flex-col gap-4 sm:flex-row justify-center lg:justify-start"
            style={{ animationDelay: "1300ms" }}
          >
            <Magnetic>
              <Link
                href={primary.href}
                className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-[#04141c] shadow-lg transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                style={{ background: accent, boxShadow: `0 10px 30px ${accent}55` }}
              >
                {primary.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <a
              href={secondary.href}
              className="inline-flex items-center justify-center rounded-full glass rounded-full px-7 py-3.5 font-semibold text-white transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-0.5 hover:border-white active:scale-[0.98]"
            >
              {secondary.label}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 sm:flex">
        Scroll
        <span className="fx-scroll-line relative block h-10 w-px overflow-hidden bg-white/20" />
      </div>
    </section>
  );
}
