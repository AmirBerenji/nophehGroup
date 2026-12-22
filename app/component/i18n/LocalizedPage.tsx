import Link from "next/link";
import Image from "next/image";
import SetLang from "./SetLang";
import JsonLd from "../seo/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../../lib/seo";
import { SITE, absUrl } from "../../config/site";
import { LANGS, PAGES, PAGE_PATH, UIS, localPath, type Lang, type PageKey } from "../../content/i18n";

const SERVICE_KEYS: PageKey[] = ["webdesign", "marketing", "photography", "product", "property", "event"];
const NAMES: Record<Lang, Record<PageKey, string>> = {
  hy: {
    home: "Գլխավոր",
    webdesign: "Վեբ կայքեր և հավելվածներ",
    marketing: "Մարքեթինգային ռազմավարություն",
    photography: "Բրենդային լուսանկարչություն",
    product: "Ապրանքների լուսանկարչություն",
    property: "Անշարժ գույքի լուսանկարչություն",
    event: "Միջոցառումների լուսանկարչություն",
  },
  fa: {
    home: "خانه",
    webdesign: "طراحی وب‌سایت و اپلیکیشن",
    marketing: "استراتژی بازاریابی",
    photography: "عکاسی برند",
    product: "عکاسی محصول",
    property: "عکاسی املاک و دکوراسیون",
    event: "عکاسی رویداد",
  },
};
const SWITCH_LABEL: Record<"en" | Lang, string> = { en: "English", hy: "Հայերեն", fa: "فارسی" };

const btn = "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 font-semibold text-white transition-colors";

/** One localized page (Armenian or Persian). Renders its own compact header/footer; the English chrome is hidden on these routes. */
export default function LocalizedPage({ lang, pageKey }: { lang: Lang; pageKey: PageKey }) {
  const ui = UIS[lang];
  const page = PAGES[lang][pageKey];
  const path = localPath(lang, pageKey);
  const isHome = pageKey === "home";
  const trail = isHome
    ? [{ name: ui.home, path }]
    : [
        { name: ui.home, path: `/${lang}` },
        { name: NAMES[lang][pageKey], path },
      ];
  const l = SITE.location;

  return (
    <div lang={lang} dir={ui.dir} className="min-h-screen text-slate-200">
      <SetLang lang={lang} dir={ui.dir} />
      {!isHome && (
        <JsonLd
          data={serviceSchema({
            path,
            serviceType: NAMES[lang][pageKey],
            name: page.h1,
            description: page.description,
          })}
        />
      )}
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(page.faq)} />

      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#04141c]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2">
          <Link href={`/${lang}`} className="inline-flex min-h-11 items-center gap-2" aria-label={`${ui.name}, ${ui.home}`}>
            <Image src={SITE.logo} alt="" width={49} height={36} />
            <span className="hidden font-bold text-white sm:inline">{ui.name}</span>
          </Link>
          <nav aria-label={ui.switchLabel} className="flex items-center gap-1 text-sm">
            {(["en", ...LANGS] as const).map((code) => {
              const href = code === "en" ? PAGE_PATH[pageKey] : localPath(code, pageKey);
              return (
                <Link
                  key={code}
                  href={href}
                  hrefLang={code}
                  lang={code}
                  aria-current={code === lang ? "true" : undefined}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 ${
                    code === lang ? "bg-[#17809a] font-semibold text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {SWITCH_LABEL[code]}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-16 pt-24 sm:px-8 sm:pt-32">
        {!isHome && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-300">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href={`/${lang}`} className="inline-flex min-h-11 items-center hover:text-[#4fd0ee]">{ui.home}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-white">{NAMES[lang][pageKey]}</li>
            </ol>
          </nav>
        )}
        <h1 className="text-3xl font-bold leading-snug text-white sm:text-5xl sm:leading-tight">{page.h1}</h1>
        <p className="mt-5 text-lg leading-loose text-slate-200">{page.answer}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`tel:${SITE.phone.tel}`} className={`${btn} bg-[#17809a] hover:bg-[#fc8500]`}>{ui.call}</a>
          <a href={SITE.messengers[0].href} target="_blank" rel="noopener noreferrer" className={`${btn} border border-white/30 hover:bg-white/10`}>WhatsApp</a>
          <a href={SITE.messengers[1].href} target="_blank" rel="noopener noreferrer" className={`${btn} border border-white/30 hover:bg-white/10`}>Telegram</a>
        </div>

        <h2 className="mt-12 text-2xl font-bold text-white">{page.includedHeading}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-6 leading-loose marker:text-[#fc8500]">
          {page.included.map((t) => <li key={t}>{t}</li>)}
        </ul>

        <h2 className="mt-12 text-2xl font-bold text-white">{ui.faqHeading}</h2>
        <div className="mt-4 space-y-4">
          {page.faq.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <h3 className="text-lg font-semibold text-white">{f.q}</h3>
              <p className="mt-2 leading-loose">{f.a}</p>
            </div>
          ))}
        </div>

        {isHome && (
          <>
            <h2 className="mt-12 text-2xl font-bold text-white">{ui.otherServices}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICE_KEYS.map((k) => (
                <li key={k}>
                  <Link href={localPath(lang, k)} className="glass glass-hover flex min-h-14 items-center rounded-2xl px-5 py-3 font-semibold text-white">
                    {NAMES[lang][k]}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        {!isHome && (
          <p className="mt-10">
            <Link href={`/${lang}`} className="inline-flex min-h-11 items-center text-[#4fd0ee] underline">{ui.otherServices}</Link>
          </p>
        )}

        <section aria-labelledby="contact" className="glass mt-14 rounded-3xl p-6 sm:p-8">
          <h2 id="contact" className="text-2xl font-bold text-white">{ui.contactHeading}</h2>
          <p className="mt-2 leading-loose">{ui.ctaText}</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-sm text-slate-400">{ui.phone}</dt><dd><a dir="ltr" href={`tel:${SITE.phone.tel}`} className="inline-flex min-h-11 items-center text-xl text-white">{SITE.phone.display}</a></dd></div>
            <div><dt className="text-sm text-slate-400">{ui.email}</dt><dd><a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center break-all text-lg text-white">{SITE.email}</a></dd></div>
            <div><dt className="text-sm text-slate-400">{ui.address}</dt><dd>{[l.streetAddress, l.city, l.country].filter(Boolean).join(", ")}<br /><a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[#4fd0ee] underline">{ui.map}</a></dd></div>
            <div><dt className="text-sm text-slate-400">{ui.hours}</dt><dd>{ui.hoursText}<br /><span className="text-slate-400">{ui.closedText}</span></dd></div>
          </dl>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} {ui.name}. {ui.rights}</p>
        <p className="mt-1"><a href={absUrl("/privacy")} className="inline-flex min-h-11 items-center hover:text-white">Privacy Policy</a></p>
      </footer>
    </div>
  );
}
