import type { Metadata } from "next";
import PhotoSubPage from "@/app/component/pages/PhotoSubPage";
import { buildMetadata } from "@/app/lib/seo";
import { PRODUCT } from "@/app/content/product";

export const metadata: Metadata = buildMetadata({ path: PRODUCT.path, ...PRODUCT.seo });

export default function Page() {
  return <PhotoSubPage lang="en" pageKey="product" />;
}
