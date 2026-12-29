import type { ReactNode } from "react";
import { Breadcrumbs } from "../sections/ServiceSections";
import type { SiteLang } from "../../lib/lang";

/** Shared frame for plain content pages (about, contact, privacy, blog). One <h1>, readable column. */
export default function PageShell({
  trail,
  eyebrow,
  title,
  lead,
  children,
  wide = false,
  lang = "en",
}: {
  trail: { name: string; path: string }[];
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  wide?: boolean;
  lang?: SiteLang;
}) {
  return (
    <div className="relative w-full px-4 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36 md:px-16">
      <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        <div className="[&_ol]:justify-start">
          <Breadcrumbs trail={trail} lang={lang} />
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-[#fc8500]">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 text-lg leading-relaxed text-slate-300">{lead}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </div>
  );
}

export const proseH2 = "mt-10 text-2xl font-bold text-white";
export const proseP = "mt-3 leading-relaxed text-slate-300";
export const proseUl = "mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-300 marker:text-[#fc8500]";
