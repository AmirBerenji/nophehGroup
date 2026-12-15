import type { Metadata } from "next";
import EventGallery from "./EventGallery";
import { withMeta } from "@/app/lib/galleryMeta";

export const metadata: Metadata = {
  title: "Events Photography",
  description:
    "Candid, high-energy event photography from Nofeh Code Studio that captures the moments that matter — conferences, workshops, and seminars.",
  alternates: {
    canonical: "https://www.nofehstudio.com/photography/event",
  },
  openGraph: {
    title: "Events Photography | Nofeh Code Studio",
    description:
      "Candid, high-energy event photography that captures the moments that matter.",
    url: "https://www.nofehstudio.com/photography/event",
  },
};

const events = [
  { n: 1, category: "Conference" },
  { n: 2, category: "Workshop" },
  { n: 3, category: "Conference" },
  { n: 4, category: "Seminar" },
  { n: 5, category: "Workshop" },
  { n: 7, category: "Conference" },
  { n: 8, category: "Seminar" },
];

export default async function Page() {
  const images = await withMeta(
    events.map((e) => ({
      src: `/assets/images/event/event${e.n}.jpg`,
      alt: `${e.category} event photograph ${e.n}`,
      category: e.category,
    }))
  );
  return <EventGallery images={images} />;
}
