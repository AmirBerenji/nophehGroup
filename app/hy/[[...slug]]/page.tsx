import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedPage from "../../component/i18n/LocalizedPage";
import HomePage from "../../component/pages/HomePage";
import HomeFrame from "../../component/pages/HomeFrame";
import PricingPage from "../../component/pages/PricingPage";
import { AboutPage, ContactPage } from "../../component/pages/InfoPages";
import MarketingPage from "../../component/pages/MarketingPage";
import WebDesignPage from "../../component/pages/WebDesignPage";
import PhotographyPage from "../../component/pages/PhotographyPage";
import PhotoSubPage from "../../component/pages/PhotoSubPage";
import { localizedMetadata } from "../../lib/i18n";
import { PAGE_PATH, keyFromSlug, type PageKey } from "../../content/i18n";

const LANG = "hy" as const;
/** Unknown paths under /hy get the site-wide 404 (server-rendered). A per-language 404 would be client-rendered, which crawlers cannot read. */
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
  if (key === "home") {
    return (
      <HomeFrame>
        <HomePage lang={LANG} />
      </HomeFrame>
    );
  }
  if (key === "webdesign") return <WebDesignPage lang={LANG} />;
  if (key === "pricing") return <PricingPage lang={LANG} />;
  if (key === "about") return <AboutPage lang={LANG} />;
  if (key === "contact") return <ContactPage lang={LANG} />;
  if (key === "marketing") return <MarketingPage lang={LANG} />;
  if (key === "photography") return <PhotographyPage lang={LANG} />;
  if (key === "product" || key === "property" || key === "event") return <PhotoSubPage lang={LANG} pageKey={key} />;
  return <LocalizedPage lang={LANG} pageKey={key} />;
}
