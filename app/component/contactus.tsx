import React from "react";
import { Phone, Mail, Clock3, Facebook, Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import Reveal from "./motion/Reveal";
import Magnetic from "./motion/Magnetic";
import { SITE } from "../config/site";
import { HOMES } from "../content/homes";
import { CHROME } from "../content/chrome";
import type { SiteLang } from "../lib/lang";

const socialIcons = { Facebook, Instagram, LinkedIn: Linkedin } as const;
const social = SITE.social.map((s) => ({ ...s, icon: socialIcons[s.label as keyof typeof socialIcons] }));

export default function ContactUs({ lang = "en" }: { lang?: SiteLang }) {
  const HOME = HOMES[lang];
  const ltr = lang === "en" ? {} : { dir: "ltr" as const };
  const cardCls = "glass glass-hover rounded-2xl p-5";
  const dtCls = "mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400";
  return (
    <section
      id="contactus"
      className="relative w-full overflow-hidden bg-[#020c12]/85 px-4 py-12 sm:px-6 sm:py-28 lg:px-12"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[60%] -translate-x-1/2 rounded-full bg-[#209EBB]/20 blur-[140px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12">
        <Reveal variant="left">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#4fd0ee] sm:text-sm">
            {HOME.contact.eyebrow}
          </p>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-white md:text-6xl">
            {HOME.contact.h2.before}<span className="text-[#fc8500]">{HOME.contact.h2.accent}</span>
          </h2>
          {HOME.contact.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-start text-base leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
              {p}
            </p>
          ))}
          <div className="mt-8">
            <Magnetic>
              <a
                href={`mailto:${SITE.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#fc8500] px-7 py-4 font-semibold text-[#04141c] shadow-lg shadow-[#fc8500]/25 transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:bg-[#209EBB] active:scale-[0.98]"
              >
                {HOME.contact.emailCta}
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <dl className="grid gap-4 text-slate-200">
          <Reveal variant="right" delay={100} className={cardCls}>
              <dt className={dtCls}>
                <Phone className="h-4 w-4 text-[#209EBB]" aria-hidden /> {HOME.contact.labels.phone}
              </dt>
              <dd>
                <a href={`tel:${SITE.phone.tel}`} {...ltr} className="inline-flex min-h-11 items-center text-xl text-white hover:text-[#209EBB]">
                  {SITE.phone.display}
                </a>
                <span className="mt-1 flex flex-wrap gap-x-5 text-base">
                  {SITE.messengers.map((m) => (
                    <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-slate-300 hover:text-[#209EBB]">
                      {m.label}
                    </a>
                  ))}
                </span>
              </dd>
          </Reveal>
          <Reveal variant="right" delay={200} className={cardCls}>
              <dt className={dtCls}>
                <Mail className="h-4 w-4 text-[#209EBB]" aria-hidden /> {HOME.contact.labels.email}
              </dt>
              <dd>
                <a href={`mailto:${SITE.email}`} {...ltr} className="inline-flex min-h-11 items-center break-all text-xl text-white hover:text-[#209EBB]">
                  {SITE.email}
                </a>
              </dd>
          </Reveal>
          <Reveal variant="right" delay={300} className={cardCls}>
              <dt className={dtCls}>
                <Clock3 className="h-4 w-4 text-[#209EBB]" aria-hidden /> {HOME.contact.labels.hours}
              </dt>
              <dd>
                <p className="text-xl text-white">{HOME.contact.hours.display}</p>
                <p className="mt-1 text-sm text-slate-400">{HOME.contact.hours.closed}</p>
              </dd>
          </Reveal>
          <Reveal variant="right" delay={400} className={`${cardCls} max-md:hidden`}>
              <dt className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">{HOME.contact.labels.follow}</dt>
              <dd className="flex gap-3">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={CHROME[lang].footer.social(s.label)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 hover:-translate-y-1 hover:border-[#fc8500] hover:text-[#fc8500]"
                  >
                    <s.icon className="h-5 w-5" aria-hidden />
                  </a>
                ))}
              </dd>
          </Reveal>
        </dl>
      </div>
    </section>
  );
}
