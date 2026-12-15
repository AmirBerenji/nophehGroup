import type { Metadata } from "next";
import ImageMasonryGallery from "@/app/component/galleryimage";
import { numbered, withMeta } from "@/app/lib/galleryMeta";

export const metadata: Metadata = {
  title: "Product Photography",
  description:
    "Clean, detail-focused product photography from Nofeh Code Studio that makes your products sell themselves.",
  alternates: {
    canonical: "https://www.nofehstudio.com/photography/product",
  },
  openGraph: {
    title: "Product Photography | Nofeh Code Studio",
    description:
      "Clean, detail-focused product photography that makes your products sell themselves.",
    url: "https://www.nofehstudio.com/photography/product",
  },
};

export default async function Page() {
  const images = await withMeta(numbered("product", "product", 15, "Product"));

  return (
    <ImageMasonryGallery
      images={images}
      title="Product Photography"
      subtitle="Clean, detail-focused shots that make your products sell themselves."
      backHref="/photography"
      backLabel="Back to Photography"
    />
  );
}
