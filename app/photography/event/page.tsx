import type { Metadata } from "next";
import EventGallery from "./EventGallery";
import { withMeta } from "@/app/lib/galleryMeta";
import { buildMetadata } from "@/app/lib/seo";
import { EVENT } from "@/app/content/event";
import PhotoServicePage from "../PhotoServicePage";

export const metadata: Metadata = buildMetadata({ path: EVENT.path, ...EVENT.seo });

export default async function Page() {
  const images = await withMeta(
    (EVENT.gallery ?? []).map((g) => ({ src: g.src, alt: g.alt, category: g.category ?? "Event" }))
  );
  return <PhotoServicePage content={EVENT} crumb="Event Photography" gallery={<EventGallery images={images} />} />;
}
