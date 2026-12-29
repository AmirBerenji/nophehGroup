import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import BackToTop from "./motion/BackToTop";
import Reveal from "./motion/Reveal";

import { SITE } from "../config/site";
import LanguageSwitcher from "./LanguageSwitcher";
import { CHROME } from "../content/chrome";
import { withLang, type SiteLang } from "../lib/lang";

const socialIcons = { Facebook, Instagram, LinkedIn: Linkedin } as const;
const socials = SITE.social.map((s) => ({ ...s, icon: socialIcons[s.label as keyof typeof socialIcons] }));

const linkCls =
  "relative inline-flex min-h-11 min-w-11 items-center text-slate-400 transition-colors duration-300 hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#fc8500] after:transition-transform after:duration-300 hover:after:scale-x-100";

export default function Footer({ lang = "en" }: { lang?: SiteLang }) {
  const t = CHROME[lang].footer;
  const services = [
    { label: t.services.webdesign, href: "/webdesign" },
    { label: t.services.marketing, href: "/marketing" },
    { label: t.services.photography, href: "/photography" },
    { label: t.services.product, href: "/photography/product" },
    { label: t.services.property, href: "/photography/property" },
    { label: t.services.event, href: "/photography/event" },
  ].map((l) => ({ ...l, href: withLang(lang, l.href) }));
  // Blog and Privacy exist in English only for now. In other languages they are left out of the company list
  // (Privacy stays, as an English-language link) so no link leads to a different language by surprise.
  const company =
    lang === "en"
      ? [
          { label: t.company.home, href: "/" },
          { label: t.company.about, href: "/about" },
          { label: t.company.pricing, href: "/pricing" },
          { label: t.company.blog, href: "/blog" },
          { label: t.company.contact, href: "/contact" },
          { label: t.company.privacy, href: "/privacy" },
        ]
      : [
          { label: t.company.home, href: withLang(lang, "/") },
          { label: t.company.about, href: withLang(lang, "/about") },
          { label: t.company.pricing, href: withLang(lang, "/pricing") },
          { label: t.company.contact, href: withLang(lang, "/contact") },
          { label: t.company.privacy, href: "/privacy", english: true },
        ];
  return (
    <footer className="relative w-full overflow-hidden bg-[#020c12] text-slate-300">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#209EBB]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-16">
        <div className="glass grid grid-cols-2 gap-x-4 gap-y-6 rounded-3xl p-5 sm:gap-10 sm:p-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <Image src="/assets/logo.png" alt={t.logoAlt} width={67} height={50} sizes="67px" className="h-[50px] w-[67px]" />
              <span className="text-lg font-semibold text-white">{SITE.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.tagline} {t.city}, {t.country}.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.social(s.label)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-1 hover:border-[#209EBB] hover:text-[#209EBB]"
                >
                  <s.icon className="h-5 w-5" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label={t.servicesHeading}>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">{t.servicesHeading}</p>
            <ul className="mt-3 space-y-0 text-sm">
              {services.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={linkCls}
                    {...("english" in l ? { lang: "en", hrefLang: "en" } : {})}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <LanguageSwitcher lang={lang} variant="footer" />
          </nav>

          <nav aria-label={t.companyHeading}>
            <p className="text-sm font-semibold uppercase tracking-wider text-white">{t.companyHeading}</p>
            <ul className="mt-3 space-y-0 text-sm">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="col-span-2 not-italic md:col-span-1">
            <p className="text-sm font-semibold uppercase tracking-wider text-white">{t.contactHeading}</p>
            <dl className="mt-3 space-y-2 text-sm text-slate-400">
              <div>
                <dt className="sr-only">{t.studio}</dt>
                <dd>
                  {SITE.name}
                  <br />
                  {lang === "en" ? (
                    [SITE.location.streetAddress, SITE.location.postalCode, t.city, t.country].filter(Boolean).join(", ")
                  ) : (
                    <>
                      {/* The street address stays in Latin letters; isolate it so it does not scramble the surrounding Persian text. */}
                      <bdi dir="ltr">{[SITE.location.streetAddress, SITE.location.postalCode].filter(Boolean).join(", ")}</bdi>
                      {lang === "fa" ? "، " : ", "}
                      {t.city}
                      {lang === "fa" ? "، " : ", "}
                      {t.country}
                    </>
                  )}
                  <br />
                  <a href={SITE.location.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${linkCls}`}>
                    {t.viewMap}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.phone}</dt>
                <dd>
                  <a href={`tel:${SITE.phone.tel}`} className={`${linkCls} text-base`} {...(lang === "en" ? {} : { dir: "ltr" as const })}>{SITE.phone.display}</a>
                  <span className="flex gap-4">
                    {SITE.messengers.map((m) => (
                      <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{m.label}</a>
                    ))}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.email}</dt>
                <dd><a href={`mailto:${SITE.email}`} className={`${linkCls} break-all text-base`}>{SITE.email}</a></dd>
              </div>
              <div>
                <dt className="sr-only">{t.hours}</dt>
                <dd>
                  {t.hoursText ?? SITE.hours.display}
                  <br />
                  {t.closedText ?? SITE.hours.closedNote}
                </dd>
              </div>
            </dl>
          </address>
        </div>

        {/* Oversized wordmark */}
        <Reveal variant="up" className="select-none">
          <p
            translate="no"
            aria-hidden
            className="mt-8 text-center font-black sm:mt-14 leading-none tracking-tighter text-[22vw] md:text-[17vw] bg-gradient-to-b from-white/25 to-white/0 bg-clip-text text-transparent"
          >
            NOFEH
          </p>
        </Reveal>

        <div className="relative flex items-center justify-between border-t border-white/10 py-6 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} {SITE.name}. {t.rights}</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
