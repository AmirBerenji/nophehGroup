import type { Metadata } from "next";
import PricingPage from "../../component/pages/PricingPage";
import { buildMetadata } from "../../lib/seo";
import { PRICING_TEXT } from "../../content/pricing";

export const metadata: Metadata = buildMetadata({ path: "/pricing", ...PRICING_TEXT.en.seo });

export default function Page() {
  return <PricingPage lang="en" />;
}
