import type { Metadata } from "next";
import { ContactPage } from "../../component/pages/InfoPages";
import { INFO } from "../../content/info";
import { buildMetadata } from "../../lib/seo";

export const metadata: Metadata = buildMetadata({ path: "/contact", ...INFO.en.contact.seo });

export default function Page() {
  return <ContactPage lang="en" />;
}
