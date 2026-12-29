import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { calloutFor, type CalloutKind } from "../../content/pricingCallout";
import { withLang, type SiteLang } from "../../lib/lang";

/** A short, visible pointer to this language's pricing page, placed in the main content of a service page. */
export default function PricingCallout({ kind, lang, accent }: { kind: CalloutKind; lang: SiteLang; accent: string }) {
  const c = calloutFor(kind, lang);
  return (
    <section className="w-full px-4 py-10 sm:px-8 md:px-16">
      <div className="glass mx-auto flex max-w-4xl flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">{c.heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{c.body}</p>
        </div>
        <Link
          href={withLang(lang, "/pricing")}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition-colors hover:brightness-110"
          style={{ backgroundColor: accent }}
        >
          {c.link}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
