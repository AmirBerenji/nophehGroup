import type { Metadata } from "next";
import NotFoundView from "../component/NotFoundView";
import { CHROME } from "../content/chrome";

/** Own title/description, noindex, and deliberately NO canonical or og:url (nothing inherited from the layout). */
export const metadata: Metadata = {
  title: { absolute: CHROME.en.notFound.title },
  description: CHROME.en.notFound.description,
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return <NotFoundView lang="en" />;
}
