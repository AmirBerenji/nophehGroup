import type { Metadata } from "next";
import ImageMasonryGallery from "@/app/component/galleryimage";
import { withMeta } from "@/app/lib/galleryMeta";
import { buildMetadata } from "@/app/lib/seo";
import { PRODUCT } from "@/app/content/product";
import PhotoServicePage from "../PhotoServicePage";

export const metadata: Metadata = buildMetadata({ path: PRODUCT.path, ...PRODUCT.seo });

export default async function Page() {
  const images = await withMeta(PRODUCT.gallery ?? []);
  return (
    <PhotoServicePage
      content={PRODUCT}
      crumb="Product Photography"
      gallery={<ImageMasonryGallery images={images} backHref="/photography" backLabel="Back to Photography" />}
    />
  );
}
