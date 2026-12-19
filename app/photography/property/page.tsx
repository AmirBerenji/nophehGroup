import type { Metadata } from "next";
import ImageMasonryGallery from "@/app/component/galleryimage";
import { withMeta } from "@/app/lib/galleryMeta";
import { buildMetadata } from "@/app/lib/seo";
import { PROPERTY } from "@/app/content/property";
import PhotoServicePage from "../PhotoServicePage";

export const metadata: Metadata = buildMetadata({ path: PROPERTY.path, ...PROPERTY.seo });

export default async function Page() {
  const images = await withMeta(PROPERTY.gallery ?? []);
  return (
    <PhotoServicePage
      content={PROPERTY}
      crumb="Real Estate & Interior Photography"
      gallery={<ImageMasonryGallery images={images} backHref="/photography" backLabel="Back to Photography" />}
    />
  );
}
