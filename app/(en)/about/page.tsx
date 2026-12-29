import type { Metadata } from "next";
import { AboutPage } from "../../component/pages/InfoPages";
import { INFO } from "../../content/info";
import { buildMetadata } from "../../lib/seo";

// TODO(owner): founder bio, studio story, years in business, team members and real studio/team photos were not supplied.
// They are deliberately not written. See app/content/info.ts.
export const metadata: Metadata = buildMetadata({ path: "/about", ...INFO.en.about.seo });

export default function Page() {
  return <AboutPage lang="en" />;
}
