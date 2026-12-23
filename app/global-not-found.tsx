import type { Metadata } from "next";
import { rootMetadata, rootViewport } from "./lib/rootmeta";
import RootShell from "./component/RootShell";
import NotFoundView from "./component/NotFoundView";
import { CHROME } from "./content/chrome";

/**
 * Any URL that matches no route at all (for example /nope). There is no single root layout any more
 * (English, Armenian and Persian each have their own), so this page brings its own <html>. It is in English.
 */
export const viewport = rootViewport;
export const metadata: Metadata = {
  ...rootMetadata,
  title: { absolute: CHROME.en.notFound.title },
  description: CHROME.en.notFound.description,
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFoundView lang="en" />
    </RootShell>
  );
}
