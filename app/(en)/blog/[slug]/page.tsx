import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell, { proseH2, proseP, proseUl } from "../../../component/pages/PageShell";
import JsonLd from "../../../component/seo/JsonLd";
import { articleSchema, breadcrumbSchema, buildMetadata } from "../../../lib/seo";
import { POSTS, getPost, postPath } from "../../../content/blog";

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return buildMetadata({ path: postPath(post.slug), title: post.title.length + 20 <= 60 ? `${post.title} | Nofeh Code Studio` : post.title, description: post.description });
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const path = postPath(post.slug);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path },
  ];
  return (
    <>
      <JsonLd data={articleSchema({ path, ...post })} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <PageShell trail={trail} eyebrow={`Published ${fmt(post.published)}`} title={post.title} lead={post.intro}>
        <article>
          {post.blocks.map((b) => (
            <section key={b.h2}>
              <h2 className={proseH2}>{b.h2}</h2>
              {b.paragraphs?.map((t) => <p key={t} className={proseP}>{t}</p>)}
              {b.list && <ul className={proseUl}>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
          <aside className="glass mt-12 rounded-2xl p-6">
            <p className="text-lg text-white">{post.cta.text}</p>
            <Link href={post.cta.href} className="mt-4 inline-flex min-h-12 items-center rounded-full bg-[#17809a] px-6 font-semibold text-white hover:bg-[#fc8500]">
              {post.cta.label}
            </Link>
          </aside>
        </article>
        <nav aria-label="Related services" className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Related services</p>
          <ul className="mt-2">
            {post.related.map((r) => (
              <li key={r.href}><Link href={r.href} className="inline-flex min-h-11 items-center text-[#4fd0ee] underline">{r.label}</Link></li>
            ))}
          </ul>
        </nav>
      </PageShell>
    </>
  );
}
