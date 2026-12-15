import type { Metadata } from "next";
import ImageMasonryGallery from "@/app/component/galleryimage";
import { numbered, withMeta } from "@/app/lib/galleryMeta";

export const metadata: Metadata = {
  title: "Property Photography",
  description:
    "Real estate and interior photography from Nofeh Code Studio that highlights every space at its best.",
  alternates: {
    canonical: "https://www.nofehstudio.com/photography/property",
  },
  openGraph: {
    title: "Property Photography | Nofeh Code Studio",
    description:
      "Real estate and interior photography that highlights every space at its best.",
    url: "https://www.nofehstudio.com/photography/property",
  },
};

export default async function Page() {
  const images = await withMeta(numbered("property", "property", 45, "Property"));

  return (
    <ImageMasonryGallery
      images={images}
      title="Property Photography"
      subtitle="Real estate and interior photography that highlights every space at its best."
      backHref="/photography"
      backLabel="Back to Photography"
    />
  );
}
