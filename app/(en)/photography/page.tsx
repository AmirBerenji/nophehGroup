import type { Metadata } from "next";
import PhotographyPage from "../../component/pages/PhotographyPage";
import { buildMetadata } from "../../lib/seo";
import { PHOTOGRAPHY } from "../../content/photography";

export const metadata: Metadata = buildMetadata({ path: PHOTOGRAPHY.path, ...PHOTOGRAPHY.seo });

export default function Page() {
  return <PhotographyPage lang="en" />;
}
