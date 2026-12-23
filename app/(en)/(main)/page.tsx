import type { Metadata } from "next";
import HomePage from "../../component/pages/HomePage";
import { buildMetadata } from "../../lib/seo";
import { HOME } from "../../content/home";

export const metadata: Metadata = buildMetadata({ path: HOME.path, ...HOME.seo });

export default function Home() {
  return <HomePage lang="en" />;
}
