import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { SITE } from "./config/site";

/** Own title/description, noindex, and deliberately NO canonical or og:url (nothing inherited from the layout). */
export const metadata: Metadata = {
  title: { absolute: "Page not found | Nofeh Code Studio" },
  description: "This page does not exist. Browse our services or get in touch with Nofeh Code Studio in Yerevan.",
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
};

const links = [
  { href: "/webdesign", label: "Website & Mobile App Design" },
  { href: "/marketing", label: "Marketing Strategy" },
  { href: "/photography", label: "Brand Photography" },
  { href: "/photography/product", label: "Product Photography" },
  { href: "/photography/property", label: "Real Estate & Interior Photography" },
  { href: "/photography/event", label: "Event Photography" },
];

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center px-6 pb-20 pt-36">
      <div className="glass mx-auto max-w-2xl rounded-3xl p-8 text-center sm:p-12">
        <Compass className="mx-auto h-10 w-10 text-[#4fd0ee]" aria-hidden />
        <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-[#fc8500]">Error 404</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-5xl">We couldn&rsquo;t find that page</h1>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">
          The link may be old or mistyped. Try one of our services, or get in touch and we will help.
        </p>
        <ul className="mt-8 grid gap-3 text-left sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="glass glass-hover flex min-h-12 items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white">
                {l.label}
                <ArrowRight className="h-4 w-4 text-[#4fd0ee]" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/#contactus" className="inline-flex min-h-12 items-center rounded-full bg-[#fc8500] px-7 py-3 font-semibold text-[#04141c] hover:bg-[#ffa133]">
            Contact us
          </Link>
          <a href={`tel:${SITE.phone.tel}`} className="text-slate-300 hover:text-white">{SITE.phone.display}</a>
        </div>
        <p className="mt-6 text-sm text-slate-400">
          <Link href="/" className="underline underline-offset-4 hover:text-white">Back to the home page</Link>
        </p>
      </div>
    </div>
  );
}
