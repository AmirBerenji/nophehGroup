import { SITE, absUrl } from "../config/site";
import { POSTS, postPath } from "../content/blog";
import { localPath } from "../content/i18n";
import { BUNDLE, PHOTO, WEBSITE } from "../content/pricing.data";
import { formatAmd } from "../lib/pricing";

export const dynamic = "force-static";

/**
 * /llms.txt, generated so that the prices always match the pricing data (app/content/pricing.data.ts)
 * and the blog list always matches app/content/blog.ts.
 */
export function GET() {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    "> Creative and digital studio in Yerevan, Armenia: website and mobile app design, brand photography and marketing strategy. Languages: English, Armenian, Persian.",
    "",
    "## Services",
    `- [Website & Mobile App Design in Yerevan](${absUrl("/webdesign")}): custom websites and apps, CRM and AI automation.`,
    `- [Marketing Strategy in Yerevan](${absUrl("/marketing")}): audience research, positioning, channel plans.`,
    `- [Brand Photography in Yerevan](${absUrl("/photography")}): brand, food and lifestyle photography.`,
    `- [Product Photography](${absUrl("/photography/product")})`,
    `- [Real Estate & Interior Photography](${absUrl("/photography/property")})`,
    `- [Event Photography](${absUrl("/photography/event")})`,
    "",
    "## Pricing",
    `- [Pricing](${absUrl("/pricing")}): all plans, packages and add-ons, in AMD.`,
    `- Websites: from ${formatAmd(WEBSITE.starter.monthly, "en")} per month for 12 months, or from ${formatAmd(WEBSITE.starter.oneTimeFrom, "en")} as a one-time purchase.`,
    `- Product photography: from ${formatAmd(PHOTO.basic.price, "en")} for ${PHOTO.basic.products} products and ${PHOTO.basic.photos} edited photos.`,
    `- Website and photography packages: from ${formatAmd(BUNDLE.launch.price, "en")}.`,
    "- Custom features, mobile apps and services without a published price are quoted in writing.",
    "",
    "## Company",
    `- [About](${absUrl("/about")})`,
    `- [Contact](${absUrl("/contact")}): ${SITE.phone.display}, ${SITE.email}, 4th floor, Hakob Hakobyan st, Yerevan. Mon-Fri 08:00-19:00.`,
    `- [Blog](${absUrl("/blog")})`,
    "",
    "## Blog posts",
    ...POSTS.map((p) => `- [${p.title}](${absUrl(postPath(p.slug))}): ${p.description}`),
    "",
    "## Armenian (Հայերեն)",
    `- [Գլխավոր էջ](${absUrl(localPath("hy", "home"))})`,
    `- [Կայքերի և հավելվածների ստեղծում](${absUrl(localPath("hy", "webdesign"))})`,
    `- [Մարքեթինգային ռազմավարություն](${absUrl(localPath("hy", "marketing"))})`,
    `- [Բրենդի լուսանկարչություն](${absUrl(localPath("hy", "photography"))})`,
    `- [Գներ](${absUrl(localPath("hy", "pricing"))})`,
    "",
    "## Persian (فارسی)",
    `- [صفحه اصلی](${absUrl(localPath("fa", "home"))})`,
    `- [طراحی وب‌سایت و اپلیکیشن](${absUrl(localPath("fa", "webdesign"))})`,
    `- [استراتژی بازاریابی](${absUrl(localPath("fa", "marketing"))})`,
    `- [عکاسی برند](${absUrl(localPath("fa", "photography"))})`,
    `- [قیمت‌ها](${absUrl(localPath("fa", "pricing"))})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
