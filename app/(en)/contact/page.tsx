import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageShell from "../../component/pages/PageShell";
import JsonLd from "../../component/seo/JsonLd";
import { breadcrumbSchema, buildMetadata, webPageSchema } from "../../lib/seo";
import { SITE } from "../../config/site";

const SEO = {
  path: "/contact",
  title: "Contact Nofeh Code Studio in Yerevan",
  description:
    "Call, email or message Nofeh Code Studio on WhatsApp or Telegram. Find our Yerevan address, map and opening hours, and tell us about your project.",
};
export const metadata: Metadata = buildMetadata(SEO);

const trail = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

const card = "glass rounded-2xl p-5 sm:p-6";
const dt = "flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400";
const link = "inline-flex min-h-11 items-center text-xl text-white hover:text-[#209EBB]";

export default function ContactPage() {
  const l = SITE.location;
  return (
    <>
      <JsonLd data={webPageSchema({ ...SEO, type: "ContactPage", name: "Contact Nofeh Code Studio" })} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <PageShell
        trail={trail}
        eyebrow="Contact"
        title="Contact Nofeh Code Studio"
        lead="Tell us what you need: a website or app, a photo shoot or a marketing plan. We reply with next steps and a written quote."
        wide
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className={card}>
            <dt className={dt}><Phone className="h-4 w-4 text-[#209EBB]" aria-hidden /> Phone</dt>
            <dd><a href={`tel:${SITE.phone.tel}`} className={link}>{SITE.phone.display}</a></dd>
          </div>
          <div className={card}>
            <dt className={dt}><MessageCircle className="h-4 w-4 text-[#209EBB]" aria-hidden /> WhatsApp and Telegram</dt>
            <dd className="flex flex-wrap gap-x-6">
              {SITE.messengers.map((m) => (
                <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" className={link}>{m.label}</a>
              ))}
            </dd>
          </div>
          <div className={card}>
            <dt className={dt}><Mail className="h-4 w-4 text-[#209EBB]" aria-hidden /> Email</dt>
            <dd><a href={`mailto:${SITE.email}`} className={`${link} break-all`}>{SITE.email}</a></dd>
          </div>
          <div className={card}>
            <dt className={dt}><Clock3 className="h-4 w-4 text-[#209EBB]" aria-hidden /> Business hours</dt>
            <dd>
              <p className="text-xl text-white">{SITE.hours.display}</p>
              <p className="mt-1 text-sm text-slate-400">{SITE.hours.closedNote}</p>
            </dd>
          </div>
          <div className={`${card} sm:col-span-2`}>
            <dt className={dt}><MapPin className="h-4 w-4 text-[#209EBB]" aria-hidden /> Studio address</dt>
            <dd>
              <address className="not-italic text-xl text-white">
                {[l.streetAddress, l.city, l.country].filter(Boolean).join(", ")}
              </address>
              <a
                href={l.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center rounded-full bg-[#17809a] px-6 font-semibold text-white hover:bg-[#fc8500]"
              >
                Open in Google Maps
              </a>
            </dd>
          </div>
        </dl>
        {/* TODO(owner): a contact form needs a mail/CRM endpoint. It is left out rather than shown without a way to receive messages. */}
        <p className="mt-8 text-slate-300">
          What to include in your message: what you need, your business, and the date you want it done. We usually answer within working hours.
        </p>
      </PageShell>
    </>
  );
}
