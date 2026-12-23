import type { Metadata } from "next";
import MarketingPage from "../../component/pages/MarketingPage";
import { buildMetadata } from "../../lib/seo";
import { MARKETING } from "../../content/marketing";

export const metadata: Metadata = buildMetadata({ path: MARKETING.path, ...MARKETING.seo });

export default function Page() {
  return <MarketingPage lang="en" />;
}
