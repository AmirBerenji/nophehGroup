import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import type { ServicePageContent } from "../../content/types";
import { SERVICE_UI } from "../../content/serviceui";
import type { SiteLang } from "../../lib/lang";

/**
 * Shared, data-driven sections for every service page.
 * Each returns null when its data is null/empty, so unfinished sections never render.
 */
type C = ServicePageContent;
const wrap = "relative w-full px-4 py-12 sm:px-8 sm:py-24 md:px-16 lg:px-24";

export function IntroSection({ data, accent }: { data: C["intro"]; accent: string }) {
  if (!data) return null;
  return (
    <section className={wrap}>
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow={data.eyebrow} title={data.heading} accent={accent} />
        <Reveal variant="up">
          <div className="glass rounded-3xl p-5 sm:p-10">
            {data.paragraphs.map((p) => (
              <p key={p} className="text-start text-[15px] leading-relaxed text-slate-200 sm:text-lg [&:not(:first-child)]:mt-3 sm:[&:not(:first-child)]:mt-4">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function IncludedSection({ data, accent, id }: { data: C["included"]; accent: string; id?: string }) {
  if (!data || data.items.length === 0) return null;
  return (
    <section id={id} className={wrap}>
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={data.eyebrow} title={data.heading} accent={accent} />
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {data.items.map((it, i) => (
            <li key={it.title}>
              <Reveal delay={i * 80} variant="up" className="h-full">
                <div className="glass glass-hover flex h-full gap-3 rounded-2xl p-4 sm:block sm:p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 sm:h-6 sm:w-6" style={{ color: accent }} aria-hidden />
                  <div>
                    <h3 className="text-base font-bold text-white sm:mt-3 sm:text-lg">{it.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300 sm:mt-2">{it.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProcessSection({ data, accent }: { data: C["process"]; accent: string }) {
  if (!data || data.steps.length === 0) return null;
  return (
    <section className={wrap}>
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={data.eyebrow} title={data.heading} accent={accent} />
        <ol className="relative space-y-6 before:absolute before:bottom-3 before:start-5 before:top-3 before:w-px before:bg-white/15 md:grid md:grid-cols-2 md:gap-4 md:space-y-0 md:before:hidden lg:grid-cols-4">
          {data.steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 md:block">
              <span
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-[#04141c] text-base font-bold md:hidden"
                style={{ borderColor: `${accent}99`, color: accent }}
                aria-hidden
              >
                {i + 1}
              </span>
              <Reveal delay={i * 100} variant="up" className="min-w-0 flex-1 md:h-full">
                <div className="md:glass md:h-full md:rounded-2xl md:p-6">
                  <span
                    className="hidden h-10 w-10 items-center justify-center rounded-full border text-base font-bold md:flex"
                    style={{ borderColor: `${accent}99`, color: accent }}
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-base font-bold text-white md:mt-3 md:text-lg">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300 md:mt-2">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>      </div>
    </section>
  );
}

export function RemoteSection({ data, accent }: { data?: C["remote"]; accent: string }) {
  if (!data) return null;
  return (
    <section className={wrap}>
      <div className="mx-auto max-w-5xl">
        <SectionTitle eyebrow={data.eyebrow} title={data.heading} accent={accent} />
        <Reveal variant="up">
          <p className="mx-auto mb-6 max-w-2xl text-center text-base leading-relaxed text-slate-200 sm:text-lg">{data.text}</p>
          <ul className={`grid grid-cols-1 gap-3 sm:gap-4 ${data.points.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            {data.points.map((pt) => (
              <li key={pt.title} className="glass flex gap-3 rounded-2xl p-4 sm:block sm:p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accent }} aria-hidden />
                <div>
                  <h3 className="text-base font-bold text-white sm:mt-2">{pt.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{pt.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function PricingSection({ data, accent, lang = "en" }: { data: C["pricing"]; accent: string; lang?: SiteLang }) {
  if (!data || data.packages.length === 0) return null;
  return (
    <section className={wrap}>
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={SERVICE_UI[lang].pricing} title={data.heading} accent={accent} />
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {data.packages.map((p) => (
            <li key={p.name} className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white">{p.name}</h3>
              <p className="mt-1 text-2xl font-extrabold" style={{ color: accent }}>{p.price}</p>
              <p className="mt-2 text-sm text-slate-300">{p.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} aria-hidden />{f}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {data.note && <p className="mt-4 text-center text-sm text-slate-400">{data.note}</p>}
      </div>
    </section>
  );
}

/** Native <details>: keyboard accessible, no JavaScript, content stays in the HTML for crawlers. */
export function FaqSection({ data, accent }: { data: C["faq"]; accent: string }) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className={wrap}>
      <div className="mx-auto max-w-3xl">
        <SectionTitle eyebrow={data.eyebrow} title={data.heading} accent={accent} />
        <div className="space-y-3">
          {data.items.map((f) => (
            <details key={f.q} className="glass group rounded-2xl p-1 open:bg-white/5">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-3 text-start text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-slate-300 transition-transform duration-300 group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-5 pb-5 pt-1 text-start text-sm leading-relaxed text-slate-300 sm:text-base">{f.link && f.a.includes(f.link.text) ? <>{f.a.split(f.link.text)[0]}<Link href={f.link.href} className="font-semibold text-[#4fd0ee] underline underline-offset-2">{f.link.text}</Link>{f.a.split(f.link.text).slice(1).join(f.link.text)}</> : f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ data, accent }: { data: C["finalCta"]; accent: string }) {
  if (!data) return null;
  return (
    <section className={wrap}>
      <Reveal variant="scale" className="mx-auto max-w-3xl">
        <div className="glass rounded-3xl p-6 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-white sm:text-4xl">{data.heading}</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-300 sm:text-lg">{data.text}</p>
          <Link
            href={data.button.href}
            className="group mt-7 inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 font-semibold text-[#04141c] shadow-lg transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
            style={{ background: accent, boxShadow: `0 10px 30px ${accent}55` }}
          >
            {data.button.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export function RelatedServices({ items, lang = "en" }: { items: C["related"]; lang?: SiteLang }) {
  if (items.length === 0) return null;
  const ui = SERVICE_UI[lang];
  return (
    <section aria-labelledby="related-title" className={`${wrap} pb-16 sm:pb-24`}>
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={ui.keepExploring} title={ui.related} />
        <span id="related-title" className="sr-only">{ui.related}</span>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {items.map((r) => (
            <li key={r.path}>
              <Link href={r.path} className="glass glass-hover group flex h-full flex-col rounded-2xl p-4 sm:p-6">
                <h3 className="text-lg font-bold text-white">{r.title}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-300 sm:mt-2">{r.text}</p>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4fd0ee] sm:mt-4">
                  {ui.learnMore} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Breadcrumbs({ trail, lang = "en" }: { trail: { name: string; path: string }[]; lang?: SiteLang }) {
  return (
    <nav aria-label={SERVICE_UI[lang].breadcrumb} className="mb-5">
      <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-slate-300 lg:justify-start">
        {trail.map((t, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={t.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-semibold text-white">{t.name}</span>
              ) : (
                <Link href={t.path} className="inline-flex min-h-11 min-w-11 items-center px-1 hover:text-[#4fd0ee]">{t.name}</Link>
              )}
              {!last && <span aria-hidden className="text-slate-500">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
