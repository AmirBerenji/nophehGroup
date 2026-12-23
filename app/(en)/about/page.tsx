import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { proseH2, proseP, proseUl } from "../../component/pages/PageShell";
import JsonLd from "../../component/seo/JsonLd";
import { breadcrumbSchema, buildMetadata, webPageSchema } from "../../lib/seo";
import { SITE } from "../../config/site";

const SEO = {
  path: "/about",
  title: "About Nofeh Code Studio | Yerevan Creative Studio",
  description:
    "Nofeh Code Studio is a Yerevan studio for website and app design, brand photography and marketing strategy, working in English, Armenian and Persian.",
};
export const metadata: Metadata = buildMetadata(SEO);

const trail = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

// TODO(owner): founder bio, studio story, years in business, team members and real studio/team photos were not supplied.
// They are deliberately not written here. Add them as sections below once real facts and photos exist.

export default function AboutPage() {
  const l = SITE.location;
  return (
    <>
      <JsonLd data={webPageSchema({ ...SEO, type: "AboutPage", name: "About Nofeh Code Studio" })} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <PageShell
        trail={trail}
        eyebrow="About us"
        title="About Nofeh Code Studio"
        lead={`${SITE.name} is a creative and digital studio in ${l.city}, ${l.country}, led by founder ${SITE.founder} together with Maral Amirkiantehran.`}
      >
        <h2 className={proseH2}>What we do</h2>
        <p className={proseP}>
          Most businesses juggle a photographer, a developer and a marketer who never talk to each other. We bring the three together, so your visuals, technology and strategy fit.
        </p>
        <ul className={proseUl}>
          <li><Link href="/webdesign" className="text-[#4fd0ee] underline">Website and mobile app design</Link>, including CRM and AI automation.</li>
          <li><Link href="/photography" className="text-[#4fd0ee] underline">Brand photography</Link>: product, real estate and interior, event, food.</li>
          <li><Link href="/marketing" className="text-[#4fd0ee] underline">Marketing strategy consulting</Link>.</li>
        </ul>

        <h2 className={proseH2}>Languages</h2>
        <p className={proseP}>We work in {SITE.languageNames.join(", ")}.</p>

        <h2 className={proseH2}>Where to find us</h2>
        <p className={proseP}>
          {[l.streetAddress, l.city, l.country].filter(Boolean).join(", ")}. {SITE.hours.display}.{" "}
          <Link href="/contact" className="text-[#4fd0ee] underline">See contact details and map</Link>.
        </p>
      </PageShell>
    </>
  );
}
