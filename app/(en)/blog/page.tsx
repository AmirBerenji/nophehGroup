import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../../component/pages/PageShell";
import JsonLd from "../../component/seo/JsonLd";
import { breadcrumbSchema, buildMetadata, webPageSchema } from "../../lib/seo";
import { POSTS, postPath } from "../../content/blog";

const SEO = {
  path: "/blog",
  title: "Blog: Websites, Photography & Marketing | Nofeh Code Studio",
  description:
    "Practical guides from a Yerevan studio on websites, photography, automation and marketing for small businesses. Clear advice you can use today.",
};
export const metadata: Metadata = buildMetadata(SEO);

const trail = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  return (
    <>
      <JsonLd data={webPageSchema({ ...SEO, type: "CollectionPage", name: "Nofeh Code Studio blog" })} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <PageShell trail={trail} eyebrow="Blog" title="Guides for small businesses" lead="Short, practical articles on websites, photography, automation and marketing.">
        <ul className="grid gap-4">
          {POSTS.map((p) => (
            <li key={p.slug}>
              <Link href={postPath(p.slug)} className="glass glass-hover block rounded-2xl p-5 sm:p-6">
                <time dateTime={p.published} className="text-sm text-slate-400">{fmt(p.published)}</time>
                <h2 className="mt-1 text-xl font-bold text-white">{p.title}</h2>
                <p className="mt-2 text-slate-300">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </PageShell>
    </>
  );
}
