import Image from "next/image";
import { CheckCircle2, ChevronDown, Plus } from "lucide-react";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import Amd from "./Amd";
import { BUNDLE, BUNDLE_IDS } from "../../content/pricing.data";
import { bundleMonthly, bundleSaving, fill, formatAmd, separatePrice, whatsappLink } from "../../lib/pricing";
import type { PricingText } from "../../content/pricing";
import type { SiteLang } from "../../lib/lang";

/** The combined packages. Separate price, saving and the monthly option are all calculated from pricing.data.ts. */
export default function BundlePackages({ t, lang, enquiry }: { t: PricingText["bundles"]; lang: SiteLang; enquiry: string }) {
  return (
    <section id="packages" className="relative w-full overflow-hidden px-4 py-12 sm:px-8 sm:py-24 md:px-16 lg:px-24">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#fc8500]/10 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow={t.eyebrow} title={t.heading} accent="#fc8500" />
        <p className="-mt-4 mb-8 text-center text-base text-slate-300 sm:-mt-8 sm:mb-10 sm:text-lg">{t.text}</p>

        {/* compact visual: website + product photography */}
        <Reveal variant="scale" className="mx-auto mb-10 max-w-xl sm:mb-14">
          <div role="img" aria-label={t.visualAlt} className="glass flex items-center justify-center gap-3 rounded-3xl p-4 sm:gap-5 sm:p-5">
            <div className="grid w-[38%] grid-cols-2 gap-1.5">
              {["product1", "product7", "product10", "product13"].map((n) => (
                <div key={n} className="relative aspect-square overflow-hidden rounded-lg">
                  <Image src={`/assets/images/product/${n}.jpg`} alt="" fill sizes="80px" className="object-cover" />
                </div>
              ))}
            </div>
            <span className="fx-float flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fc8500] text-[#04141c]" aria-hidden>
              <Plus className="h-5 w-5" />
            </span>
            <div className="w-[44%] overflow-hidden rounded-xl border border-white/15 bg-[#071f2c]">
              <div className="flex items-center gap-1 px-2 py-1.5">
                <i className="h-1.5 w-1.5 rounded-full bg-white/30" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/10" />
              </div>
              <div className="relative mx-2 aspect-[16/9] overflow-hidden rounded-md">
                <Image src="/assets/images/product/product5.jpg" alt="" fill sizes="160px" className="object-cover" />
              </div>
              <div className="flex gap-1.5 p-2">
                <span className="h-3 flex-1 rounded-full bg-[#209EBB]" />
                <span className="h-3 w-8 rounded-full bg-white/15" />
              </div>
            </div>
          </div>
        </Reveal>

        <ul className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {BUNDLE_IDS.map((id, i) => {
            const p = t.plans[id];
            const featured = id === "growth";
            const m = bundleMonthly(id);
            const cta = whatsappLink(fill(enquiry, { item: `${p.name} (${formatAmd(BUNDLE[id].price, lang)})` }));
            return (
              <li key={id} className={featured ? "max-lg:order-first" : ""}>
                <Reveal delay={i * 120} variant="up" className="h-full">
                  <div className={`glass glass-hover relative flex h-full flex-col rounded-3xl p-6 sm:p-7 ${featured ? "border-[#fc8500]/60 bg-white/[0.07] shadow-[0_20px_60px_rgba(252,133,0,0.15)] lg:-translate-y-3" : ""}`}>
                    {featured && <span className="absolute -top-3 start-6 rounded-full bg-[#fc8500] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#04141c]">{t.recommended}</span>}
                    <h3 className="text-xl font-bold text-white">{p.name}</h3>

                    <p className="mt-5 text-sm text-slate-400">
                      {t.separate}: <Amd value={separatePrice(id)} lang={lang} className="line-through decoration-slate-500" />
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-200">{t.packagePrice}</p>
                    <Amd value={BUNDLE[id].price} lang={lang} className="text-3xl font-extrabold text-white sm:text-4xl" />
                    <p className="mt-2">
                      <span className="inline-flex rounded-full bg-[#fc8500]/15 px-3 py-1 text-sm font-bold text-[#fc8500]">
                        {fill(t.save, { amount: formatAmd(bundleSaving(id), lang) })}
                      </span>
                    </p>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#4fd0ee]">{t.includesLabel}</p>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-200">
                      {p.includes.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4fd0ee]" aria-hidden />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <details className="group mt-4 rounded-xl border border-white/10 bg-white/[0.03]">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-2 text-sm font-semibold text-[#4fd0ee] [&::-webkit-details-marker]:hidden">
                        {t.monthlyToggle}
                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden />
                      </summary>
                      <p className="px-4 pb-4 text-sm leading-relaxed text-slate-300">
                        {fill(t.monthlyText, { initial: formatAmd(m.initial, lang), monthly: formatAmd(m.monthly, lang), total: formatAmd(m.total, lang) })}
                      </p>
                    </details>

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
      </div>
    </section>
  );
}
