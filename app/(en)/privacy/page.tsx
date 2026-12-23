import type { Metadata } from "next";
import PageShell, { proseH2, proseP, proseUl } from "../../component/pages/PageShell";
import JsonLd from "../../component/seo/JsonLd";
import { breadcrumbSchema, buildMetadata } from "../../lib/seo";
import { SITE } from "../../config/site";

const SEO = {
  path: "/privacy",
  title: "Privacy Policy | Nofeh Code Studio",
  description:
    "How Nofeh Code Studio handles personal data on nofehstudio.com: what we collect, analytics tools we use, how you can contact us and your choices.",
};
export const metadata: Metadata = buildMetadata(SEO);

const trail = [
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy" },
];

// TODO(owner): have this text reviewed against the laws that apply to your visitors (for example GDPR for EU visitors).
export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <PageShell trail={trail} eyebrow="Legal" title="Privacy Policy" lead="Last updated: 22 December 2026.">
        <p className={proseP}>
          This policy explains what {SITE.name} (&ldquo;we&rdquo;) does with information on {SITE.url.replace("https://", "")}.
        </p>

        <h2 className={proseH2}>What we collect</h2>
        <ul className={proseUl}>
          <li><strong className="text-white">Messages you send us.</strong> If you call, email, or message us on WhatsApp or Telegram, we receive what you send (for example your name, contact details and project description) and use it only to answer you and to prepare a quote.</li>
          <li><strong className="text-white">Usage data.</strong> The website uses Google Analytics 4 and Vercel Analytics to understand which pages are visited and how visitors reach us. This includes the pages viewed, approximate location, device and browser type. We also record when someone clicks a phone, email, WhatsApp or Telegram link, without recording who they are.</li>
        </ul>
        <p className={proseP}>This website has no user accounts, no online payments and no contact form that stores your data.</p>

        <h2 className={proseH2}>How we use it</h2>
        <ul className={proseUl}>
          <li>To reply to your enquiry and provide our services.</li>
          <li>To improve the website and understand what visitors need.</li>
        </ul>
        <p className={proseP}>We do not sell your personal data.</p>

        <h2 className={proseH2}>Third parties</h2>
        <p className={proseP}>
          Google (analytics) and Vercel (hosting and analytics) process usage data for us under their own privacy policies. Messaging services you choose to use, such as WhatsApp and Telegram, have their own policies.
        </p>

        <h2 className={proseH2}>Your choices</h2>
        <ul className={proseUl}>
          <li>You can block analytics cookies in your browser settings or with a browser extension.</li>
          <li>You can ask us to see, correct or delete the messages you sent us.</li>
        </ul>

        <h2 className={proseH2}>Contact</h2>
        <p className={proseP}>
          For any privacy question, write to{" "}
          <a href={`mailto:${SITE.email}`} className="text-[#4fd0ee] underline">{SITE.email}</a>.
        </p>
      </PageShell>
    </>
  );
}
