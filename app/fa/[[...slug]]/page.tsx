import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedPage from "../../component/i18n/LocalizedPage";
import { localizedMetadata } from "../../lib/i18n";
import { PAGE_PATH, keyFromSlug, type PageKey } from "../../content/i18n";

const LANG = "fa" as const;
export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(PAGE_PATH) as PageKey[]).map((k) => ({
    slug: k === "home" ? [] : PAGE_PATH[k].split("/").filter(Boolean),
  }));
}

type P = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const key = keyFromSlug((await params).slug);
  return key ? localizedMetadata(LANG, key) : {};
}

export default async function Page({ params }: P) {
  const key = keyFromSlug((await params).slug);
  if (!key) notFound();
  return <LocalizedPage lang={LANG} pageKey={key} />;
}
