import type { Metadata } from "next";
import PhotoSubPage from "@/app/component/pages/PhotoSubPage";
import { buildMetadata } from "@/app/lib/seo";
import { EVENT } from "@/app/content/event";

export const metadata: Metadata = buildMetadata({ path: EVENT.path, ...EVENT.seo });

export default function Page() {
  return <PhotoSubPage lang="en" pageKey="event" />;
}
