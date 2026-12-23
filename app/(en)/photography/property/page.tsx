import type { Metadata } from "next";
import PhotoSubPage from "@/app/component/pages/PhotoSubPage";
import { buildMetadata } from "@/app/lib/seo";
import { PROPERTY } from "@/app/content/property";

export const metadata: Metadata = buildMetadata({ path: PROPERTY.path, ...PROPERTY.seo });

export default function Page() {
  return <PhotoSubPage lang="en" pageKey="property" />;
}
