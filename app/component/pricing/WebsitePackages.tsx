"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Info } from "lucide-react";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import Amd from "./Amd";
import { PLAN_IDS, WEBSITE, type PlanId } from "../../content/pricing.data";
import { fill, whatsappLink, yearTotal } from "../../lib/pricing";
import type { PricingText } from "../../content/pricing";
import type { SiteLang } from "../../lib/lang";

type Mode = "monthly" | "onetime";

/** Website plans with the Monthly / One-Time toggle. All numbers come from pricing.data.ts. */
export default function WebsitePackages({ t, lang, enquiry }: { t: PricingText["websites"]; lang: SiteLang; enquiry: string }) {
  const [mode, setMode] = useState<Mode>("monthly");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const modes: { id: Mode; label: string }[] = [
    { id: "monthly", label: t.monthly },
    { id: "onetime", label: t.onetime },
  ];

  return (
    <section id="websites" className="relative w-full overflow-hidden px-4 py-12 sm:px-8 sm:py-24 md:px-16 lg:px-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[60%] -translate-x-1/2 rounded-full bg-[#209EBB]/15 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow={t.eyebrow} title={t.heading} accent="#4fd0ee" />
        <p className="-mt-4 mb-8 text-center text-base text-slate-300 sm:-mt-8 sm:mb-10 sm:text-lg">{t.text}</p>

        {/* payment toggle */}
        <div role="radiogroup" aria-label={t.toggleAria} className="glass relative mx-auto mb-10 grid w-full max-w-md grid-cols-2 rounded-full p-1 sm:mb-14">
          <span
            aria-hidden
            className="absolute inset-y-1 start-1 w-[calc(50%-0.25rem)] rounded-full bg-[#209EBB] shadow-lg shadow-[#209EBB]/30 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(${mode === "monthly" ? "0" : lang === "fa" ? "-100%" : "100%"})` }}
          />
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`relative z-10 min-h-11 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-300 sm:text-base ${mode === m.id ? "text-[#04141c]" : "text-slate-200 hover:text-white"}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {PLAN_IDS.map((id: PlanId, i) => {
            const p = t.plans[id];
            const w = WEBSITE[id];
            const featured = id === "business";
            const expanded = !!open[id];
            const price = mode === "monthly" ? w.monthly : w.oneTimeFrom;
            const cta = whatsappLink(fill(enquiry, { item: `${p.name} (${mode === "monthly" ? t.monthly : t.onetime})` }));
            return (
              <li key={id} className={`${featured ? "max-lg:order-first" : ""}`}>
                <Reveal delay={i * 120} variant="up" className="h-full">
                  <div
                    className={`glass glass-hover relative flex h-full flex-col rounded-3xl p-6 sm:p-7 ${
                      featured ? "border-[#fc8500]/60 bg-white/[0.07] shadow-[0_20px_60px_rgba(252,133,0,0.15)] lg:-translate-y-3" : ""
                    }`}
                  >
                    {featured && (
                      <span className="absolute -top-3 start-6 rounded-full bg-[#fc8500] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#04141c]">{t.recommended}</span>
                    )}
                    <h3 className="text-xl font-bold text-white">{p.name}</h3>
                    <p className="mt-1 text-sm text-slate-300">{p.tagline}</p>

                    <div key={mode} className="fx-rise-soft !block mt-5">
                      {mode === "onetime" && <p className="text-sm font-semibold text-slate-300">{t.oneTimeFrom}</p>}
                      <p className="flex flex-wrap items-baseline gap-x-2">
                        <Amd value={price} lang={lang} className="text-3xl font-extrabold text-white sm:text-4xl" />
                        {mode === "monthly" && <span className="text-base font-semibold text-slate-300">{t.perMonth}</span>}
                      </p>
                      {mode === "monthly" ? (
                        <p className="mt-1 text-sm text-slate-300">
                          {t.total12}: <Amd value={yearTotal(id)} lang={lang} className="font-semibold text-[#4fd0ee]" />
                        </p>
                      ) : (
                        <p className="mt-1 text-sm text-slate-400">
                          {t.monthly}: <Amd value={w.monthly} lang={lang} />
                          {t.perMonth}
                        </p>
                      )}
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                      {p.top.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4fd0ee]" aria-hidden />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    {/* expandable: remaining features + what the monthly plan includes */}
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden" inert={!expanded}>
                        <ul id={`more-${id}`} className="mt-2.5 space-y-2.5 text-sm text-slate-200">
                          {p.more.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4fd0ee]" aria-hidden />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#fc8500]">{t.includesLabel}</p>
                        <ul className="mt-2.5 space-y-2.5 pb-1 text-sm text-slate-200">
                          {[...p.monthlyIncludes, fill(t.updates, { minutes: w.updateMinutes })].map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fc8500]" aria-hidden />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`more-${id}`}
                      onClick={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}
                      className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start rounded-full text-sm font-semibold text-[#4fd0ee] hover:text-white"
                    >
                      {expanded ? t.hideAll : t.viewAll}
                      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} aria-hidden />
                    </button>

                    <div className="mt-auto pt-5">
                      <a
                        href={cta}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 py-3 font-semibold transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${
                          featured ? "bg-[#fc8500] text-[#04141c] shadow-lg shadow-[#fc8500]/25 hover:bg-[#ff9a26]" : "bg-[#209EBB] text-[#04141c] shadow-lg shadow-[#209EBB]/25 hover:bg-[#33b1ce]"
                        }`}
                      >
                        {p.cta}
                      </a>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal variant="up" className="mx-auto mt-10 max-w-3xl">
          <div className="glass rounded-2xl p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <Info className="h-5 w-5 text-[#4fd0ee]" aria-hidden />
              {t.conditionsHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
              {t.conditions.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fc8500]" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
