import JsonLd from "./JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../../lib/seo";
import type { ServicePageContent } from "../../content/types";

/** Service + (optional) BreadcrumbList + (optional) FAQPage, all generated from the page's own data. */
export default function ServiceJsonLd({
  content,
  trail,
}: {
  content: ServicePageContent;
  trail?: { name: string; path: string }[];
}) {
  return (
    <>
      <JsonLd data={serviceSchema({ path: content.path, ...content.schema })} />
      {trail && <JsonLd data={breadcrumbSchema(trail)} />}
      {content.faq && content.faq.items.length > 0 && <JsonLd data={faqSchema(content.faq.items)} />}
    </>
  );
}
