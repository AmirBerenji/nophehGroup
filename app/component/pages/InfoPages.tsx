import Link from "next/link";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageShell, { proseH2, proseP, proseUl } from "./PageShell";
import JsonLd from "../seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "../../lib/seo";
import { SITE } from "../../config/site";
import { CHROME } from "../../content/chrome";
import { INFO } from "../../content/info";
import { localPath } from "../../content/i18n";
import { fill } from "../../lib/pricing";
import { withLang, type SiteLang } from "../../lib/lang";

const PARTNER = "Maral Amirkiantehran";
const linkCls = "text-[#4fd0ee] underline";

/** Street, city and country, in the language of the page. */
function address(lang: SiteLang) {
  const f = CHROME[lang].footer;
  const l = SITE.location;
  return [l.streetAddress, f.city, f.country].filter(Boolean).join(lang === "fa" ? "، " : ", ");
}

const pathOf = (lang: SiteLang, key: "about" | "contact") => (lang === "en" ? (key === "about" ? "/about" : "/contact") : localPath(lang, key));

export function AboutPage({ lang }: { lang: SiteLang }) {
  const t = INFO[lang];
  const a = t.about;
  const f = CHROME[lang].footer;
  const path = pathOf(lang, "about");
  const trail = [
    { name: t.home, path: withLang(lang, "/") },
    { name: a.crumb, path },
  ];
  const sep = lang === "fa" ? "، " : ", ";
  return (
    <>
      <JsonLd data={webPageSchema({ path, type: "AboutPage", name: a.schemaName, description: a.seo.description, lang })} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <PageShell
        lang={lang}
        trail={trail}
        eyebrow={a.eyebrow}
        title={a.title}
        lead={fill(a.lead, { name: SITE.name, city: f.city, country: f.country, founder: SITE.founder, partner: PARTNER })}
      >
        <h2 className={proseH2}>{a.whatHeading}</h2>
        <p className={proseP}>{a.whatIntro}</p>
        <ul className={proseUl}>
          {a.services.map((s) => (
            <li key={s.href}>
              <Link href={withLang(lang, s.href)} className={linkCls}>{s.label}</Link>
              {s.rest}
            </li>
          ))}
          <li>
            {a.pricingLine.before}
            <Link href={withLang(lang, "/pricing")} className={linkCls}>{a.pricingLine.link}</Link>
            {a.pricingLine.after}
          </li>
        </ul>

        <h2 className={proseH2}>{a.languagesHeading}</h2>
        <p className={proseP}>{fill(a.languagesBody, { languages: a.languageNames.join(sep) })}</p>

        <h2 className={proseH2}>{a.whereHeading}</h2>
        <p className={proseP}>
          {fill(a.whereBody, { address: address(lang), hours: t.contact.hoursText })}{" "}
          <Link href={pathOf(lang, "contact")} className={linkCls}>{a.contactLink}</Link>
          {lang === "hy" ? "։" : "."}
        </p>
      </PageShell>
    </>
  );
}

const card = "glass rounded-2xl p-5 sm:p-6";
const dt = "flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400";
const link = "inline-flex min-h-11 items-center text-xl text-white hover:text-[#209EBB]";

export function ContactPage({ lang }: { lang: SiteLang }) {
  const t = INFO[lang];
  const c = t.contact;
  const path = pathOf(lang, "contact");
  const trail = [
    { name: t.home, path: withLang(lang, "/") },
    { name: c.crumb, path },
  ];
  // Phone number, e-mail and Latin addresses keep left-to-right order inside right-to-left Persian text.
  const ltr = lang === "fa" ? ({ dir: "ltr" } as const) : {};
  return (
    <>
      <JsonLd data={webPageSchema({ path, type: "ContactPage", name: c.schemaName, description: c.seo.description, lang })} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <PageShell lang={lang} trail={trail} eyebrow={c.eyebrow} title={c.title} lead={c.lead} wide>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className={card}>
            <dt className={dt}><Phone className="h-4 w-4 text-[#209EBB]" aria-hidden /> {c.phone}</dt>
            <dd><a href={`tel:${SITE.phone.tel}`} className={`${link}`} {...ltr}>{SITE.phone.display}</a></dd>
          </div>
          <div className={card}>
            <dt className={dt}><MessageCircle className="h-4 w-4 text-[#209EBB]" aria-hidden /> {c.messengers}</dt>
            <dd className="flex flex-wrap gap-x-6">
              {SITE.messengers.map((m) => (
                <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className={link}>{m.label}</a>
              ))}
            </dd>
          </div>
          <div className={card}>
            <dt className={dt}><Mail className="h-4 w-4 text-[#209EBB]" aria-hidden /> {c.email}</dt>
            <dd><a href={`mailto:${SITE.email}`} className={`${link} break-all`} {...ltr}>{SITE.email}</a></dd>
          </div>
          <div className={card}>
            <dt className={dt}><Clock3 className="h-4 w-4 text-[#209EBB]" aria-hidden /> {c.hours}</dt>
            <dd>
              <p className="text-xl text-white">{c.hoursText}</p>
              <p className="mt-1 text-sm text-slate-400">{c.closedText}</p>
            </dd>
          </div>
          <div className={`${card} sm:col-span-2`}>
            <dt className={dt}><MapPin className="h-4 w-4 text-[#209EBB]" aria-hidden /> {c.address}</dt>
            <dd>
              <address className="not-italic text-xl text-white">{address(lang)}</address>
              <a
                href={SITE.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center rounded-full bg-[#17809a] px-6 font-semibold text-white hover:bg-[#fc8500]"
              >
                {c.map}
              </a>
            </dd>
          </div>
        </dl>
        {/* TODO(owner): a contact form needs a mail/CRM endpoint. It is left out rather than shown without a way to receive messages. */}
        <p className="mt-8 text-slate-300">{c.include}</p>
      </PageShell>
    </>
  );
}
