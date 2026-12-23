import { ChevronDown, Camera, Cpu, Code2 } from "lucide-react";
import SectionTitle from "../motion/SectionTitle";
import Reveal from "../motion/Reveal";
import Amd from "./Amd";
import { EXTRAS, type ExtraGroup } from "../../content/pricing.data";
import { fill, whatsappLink } from "../../lib/pricing";
import type { PricingText } from "../../content/pricing";
import type { SiteLang } from "../../lib/lang";

const GROUPS: { id: ExtraGroup; icon: typeof Cpu }[] = [
  { id: "digital", icon: Cpu },
  { id: "photography", icon: Camera },
  { id: "custom", icon: Code2 },
];

/** Compact price list in the site's native <details> accordions (keyboard accessible, no JavaScript). */
export default function AdditionalServices({ t, lang, enquiry }: { t: PricingText["extras"]; lang: SiteLang; enquiry: string }) {
  return (
    <section id="services" className="relative w-full px-4 py-12 sm:px-8 sm:py-24 md:px-16 lg:px-24">
      <div className="mx-auto max-w-3xl">
        <SectionTitle eyebrow={t.eyebrow} title={t.heading} accent="#4fd0ee" />
        <p className="-mt-4 mb-8 text-center text-base text-slate-300 sm:-mt-8 sm:mb-10 sm:text-lg">{t.text}</p>

        <div className="space-y-3">
          {GROUPS.map(({ id, icon: Icon }, gi) => (
            <Reveal key={id} variant="up" delay={gi * 100}>
              <details open={id === "digital"} className="glass group rounded-2xl p-1 open:bg-white/5">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 text-start text-base font-semibold text-white sm:px-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#209EBB]/15 text-[#4fd0ee]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    {t.groups[id]}
                  </span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-300 transition-transform duration-300 group-open:rotate-180" aria-hidden />
                </summary>
                <ul className="divide-y divide-white/10 px-4 pb-3 sm:px-5">
                  {EXTRAS.filter((e) => e.group === id).map((e) => (
                    <li key={e.id}>
                      <a
                        href={whatsappLink(fill(enquiry, { item: t.names[e.id] }))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/row flex min-h-12 items-center justify-between gap-4 py-2.5 text-start"
                      >
                        <span className="text-sm text-slate-100 transition-colors group-hover/row:text-white sm:text-base">{t.names[e.id]}</span>
                        <span className="shrink-0 text-end text-sm font-bold sm:text-base">
                          {e.price === null ? (
                            <span className="text-[#fc8500]">{t.quote}</span>
                          ) : (
                            <span className="text-[#4fd0ee]">
                              <span className="me-1 font-medium text-slate-400">{t.from}</span>
                              <Amd value={e.price} lang={lang} />
                              {e.unit === "month" ? t.perMonth : e.unit === "photo" ? t.perPhoto : ""}
                            </span>
                          )}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
