import JsonLd from "./JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "../../lib/seo";
import { langFromPath } from "../../lib/lang";
import type { ServicePageContent } from "../../content/types";

/** Service + (optional) BreadcrumbList + (optional) FAQPage, all generated from the page's own data. */
export default function ServiceJsonLd({
  content,
  trail,
}: {
  content: ServicePageContent;
  trail?: { name: string; path: string }[];
}) {
  const lang = langFromPath(content.path);
  return (
    <>
      {/* Armenian and Persian pages also declare their language on a WebPage node (English pages are unchanged). */}
      {lang !== "en" && (
        <JsonLd data={{ ...webPageSchema({ path: content.path, type: "WebPage", name: content.seo.title, description: content.seo.description }), inLanguage: lang }} />
      )}
      <JsonLd data={serviceSchema({ path: content.path, ...content.schema })} />
      {trail && <JsonLd data={breadcrumbSchema(trail)} />}
      {content.faq && content.faq.items.length > 0 && <JsonLd data={faqSchema(content.faq.items)} />}
    </>
  );
}
