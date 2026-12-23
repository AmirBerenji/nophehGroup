import type { Metadata } from "next";
import WebDesignPage from "../../component/pages/WebDesignPage";
import { buildMetadata } from "../../lib/seo";
import { WEBDESIGN } from "../../content/webdesign";

export const metadata: Metadata = buildMetadata({ path: WEBDESIGN.path, ...WEBDESIGN.seo });

export default function Page() {
  return <WebDesignPage lang="en" />;
}
