import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { SITE } from "../config/site";
import { CHROME } from "../content/chrome";
import { withLang, type SiteLang } from "../lib/lang";

/** The 404 body, in the language of the section it is shown in. */
export default function NotFoundView({ lang }: { lang: SiteLang }) {
  const t = CHROME[lang];
  const s = t.footer.services;
  const links = [
    { href: "/webdesign", label: s.webdesign },
    { href: "/marketing", label: s.marketing },
    { href: "/photography", label: s.photography },
    { href: "/photography/product", label: s.product },
    { href: "/photography/property", label: s.property },
    { href: "/photography/event", label: s.event },
  ];
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center px-6 pb-20 pt-36">
      <div className="glass mx-auto max-w-2xl rounded-3xl p-8 text-center sm:p-12">
        <Compass className="mx-auto h-10 w-10 text-[#4fd0ee]" aria-hidden />
        <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-[#fc8500]">{t.notFound.code}</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-5xl">{t.notFound.heading}</h1>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">{t.notFound.body}</p>
        <ul className="mt-8 grid gap-3 text-start sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={withLang(lang, l.href)} className="glass glass-hover flex min-h-12 items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white">
                {l.label}
                <ArrowRight className="h-4 w-4 text-[#4fd0ee] rtl:rotate-180" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={withLang(lang, "/#contactus")} className="inline-flex min-h-12 items-center rounded-full bg-[#fc8500] px-7 py-3 font-semibold text-[#04141c] hover:bg-[#ffa133]">
            {t.notFound.contact}
          </Link>
          <a href={`tel:${SITE.phone.tel}`} dir="ltr" className="text-slate-300 hover:text-white">{SITE.phone.display}</a>
        </div>
        <p className="mt-6 text-sm text-slate-400">
          <Link href={withLang(lang, "/")} className="underline underline-offset-4 hover:text-white">{t.notFound.back}</Link>
        </p>
      </div>
    </div>
  );
}
