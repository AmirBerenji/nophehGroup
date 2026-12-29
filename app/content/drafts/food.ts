import type { ServicePageContent } from "../types";
import { relatedFor } from "../related.i18n";
import { EXTRAS } from "../pricing.data";
import { formatAmd } from "../../lib/pricing";

/**
 * DRAFT, NOT PUBLISHED. /photography/food is not registered in PAGE_PATH, SERVICES, the sitemap or the navigation, so
 * nothing in this file is reachable on the site.
 *
 * It follows the structure of the product page (ServicePageContent) in English, Armenian and Persian.
 *
 * TODO(owner) before publishing:
 *  - real food photos (gallery is empty and hero.image is empty on purpose; no stock or product photos are used);
 *  - what is really included in a food shoot (dishes per shoot, menu / delivery-app / social formats, on-location vs studio),
 *    delivery times, and any client names that may be shown;
 *  - native-speaker review of the Armenian and Persian text.
 * The only fact taken from the site is the starting price (pricing.data.ts, "food": per photo).
 * To publish: add "food" to PageKey/PAGE_PATH (app/content/i18n.ts), register FOOD* in SERVICES, add a route in
 * app/(en)/photography/food, handle the key in the hy/fa catch-alls, add it to ROUTES, footer and llms.txt,
 * and set SITE.stats.photographySpecialities back to 4.
 */
const FOOD_PRICE = EXTRAS.find((e) => e.id === "food")?.price ?? 0;
const FROM = (lang: "en" | "hy" | "fa") => formatAmd(FOOD_PRICE, lang);

export const FOOD: ServicePageContent = {
  path: "/photography/food",
  seo: {
    title: "Food Photography in Yerevan | Nofeh Code Studio",
    description: `Food photography in Yerevan for restaurants, cafés and food brands, from ${FROM("en")} per photo. Book your shoot.`,
    image: "/og-image.jpg",
  },
  schema: {
    serviceType: "Food photography",
    name: "Food Photography in Yerevan",
    description: "Food photography for restaurants, cafés and food brands in Yerevan, Armenia.",
  },
  hero: {
    eyebrow: "Food Photography",
    h1: "Food Photography in Yerevan",
    accentWords: 2,
    subtitle: "Photos that make your dishes look as good as they taste",
    description: `Nofeh Code Studio provides food photography in Yerevan, Armenia, for restaurants, cafés and food brands. Food photography starts at ${FROM("en")} per photo.`,
    features: [`From ${FROM("en")} per photo`, "Editing included", "[TODO(owner): confirm and add real inclusions]"],
    primary: { label: "Book a Shoot", href: "/#contactus" },
    secondary: { label: "See the Portfolio", href: "#portfolio" },
    image: "", // TODO(owner): a real food photo
    imageAlt: "", // TODO(owner)
    accent: "#209EBB",
  },
  intro: null, // TODO(owner): who the service is for and what a food shoot covers, written from real details.
  included: null, // TODO(owner)
  process: null, // TODO(owner)
  portfolio: null, // TODO(owner): only with real food photos
  pricing: null,
  faq: {
    eyebrow: "FAQ",
    heading: "Food photography questions",
    items: [
      {
        q: "How much does food photography cost in Yerevan?",
        a: `Food photography starts at ${FROM("en")} per photo. Larger packages and other shoots are listed on our pricing page.`,
        link: { text: "pricing page", href: "/pricing" },
      },
    ],
  },
  finalCta: { heading: "Ready for food photos that sell?", text: "Tell us about your menu and where the photos will be used. We will reply with a written quote.", button: { label: "Book a Shoot", href: "/#contactus" } },
  related: [],
  gallery: [],
};

export const FOOD_HY: ServicePageContent = {
  ...FOOD,
  path: "/hy/photography/food",
  seo: {
    title: "Սննդի լուսանկարահանում Երևանում | Nofeh Code Studio",
    description: `Սննդի լուսանկարահանում Երևանում՝ ռեստորանների, սրճարանների և սննդի բրենդների համար, ${FROM("hy")}-ից մեկ լուսանկարի համար։ Ամրագրեք նկարահանում։`,
    image: "/og-image.jpg",
  },
  schema: { serviceType: "Սննդի լուսանկարահանում", name: "Սննդի լուսանկարահանում Երևանում", description: "Սննդի լուսանկարահանում ռեստորանների, սրճարանների և սննդի բրենդների համար Երևանում, Հայաստանում։" },
  hero: {
    ...FOOD.hero,
    eyebrow: "Սննդի լուսանկարահանում",
    h1: "Սննդի լուսանկարահանում Երևանում",
    subtitle: "Լուսանկարներ, որտեղ ձեր ուտեստները նույնքան համեղ են երևում, որքան համեղ են",
    description: `Nofeh Code Studio-ն Երևանում, Հայաստանում սննդի լուսանկարահանում է իրականացնում ռեստորանների, սրճարանների և սննդի բրենդների համար։ Սննդի լուսանկարահանումը սկսվում է ${FROM("hy")}-ից՝ մեկ լուսանկարի համար։`,
    features: [`${FROM("hy")}-ից՝ մեկ լուսանկարի համար`, "Մշակումը ներառված է", "[TODO(owner): հաստատել և ավելացնել իրական ներառվածը]"],
    primary: { label: "Ամրագրել նկարահանում", href: "/hy#contactus" },
    secondary: { label: "Դիտել աշխատանքները", href: "#portfolio" },
  },
  faq: {
    eyebrow: "Հաճախակի տրվող հարցեր",
    heading: "Հարցեր սննդի լուսանկարահանման մասին",
    items: [
      {
        q: "Որքա՞ն արժե սննդի լուսանկարահանումը Երևանում",
        a: `Սննդի լուսանկարահանումը սկսվում է ${FROM("hy")}-ից՝ մեկ լուսանկարի համար։ Ավելի մեծ փաթեթները և մյուս նկարահանումները նշված են մեր գների էջում։`,
        link: { text: "գների էջում", href: "/hy/pricing" },
      },
    ],
  },
  finalCta: { heading: "Պատրա՞ստ եք վաճառող սննդի լուսանկարների", text: "Պատմեք ձեր մենյուի և լուսանկարների նպատակի մասին։ Մենք կուղարկենք գրավոր գնային առաջարկ։", button: { label: "Ամրագրել նկարահանում", href: "/hy#contactus" } },
  related: [relatedFor("hy", "photography"), relatedFor("hy", "product"), relatedFor("hy", "event")],
};

export const FOOD_FA: ServicePageContent = {
  ...FOOD,
  path: "/fa/photography/food",
  seo: {
    title: "عکاسی غذا در ایروان | Nofeh Code Studio",
    description: `عکاسی غذا در ایروان برای رستوران‌ها، کافه‌ها و برندهای غذایی، از ${FROM("fa")} برای هر عکس. جلسه عکاسی رزرو کنید.`,
    image: "/og-image.jpg",
  },
  schema: { serviceType: "عکاسی غذا", name: "عکاسی غذا در ایروان", description: "عکاسی غذا برای رستوران‌ها، کافه‌ها و برندهای غذایی در ایروان، ارمنستان." },
  hero: {
    ...FOOD.hero,
    eyebrow: "عکاسی غذا",
    h1: "عکاسی غذا در ایروان",
    subtitle: "عکس‌هایی که غذای شما را به همان اندازه خوشمزه نشان می‌دهند که هست",
    description: `Nofeh Code Studio در ایروان، ارمنستان برای رستوران‌ها، کافه‌ها و برندهای غذایی عکاسی غذا انجام می‌دهد. عکاسی غذا از ${FROM("fa")} برای هر عکس شروع می‌شود.`,
    features: [`از ${FROM("fa")} برای هر عکس`, "ویرایش عکس‌ها شامل است", "[TODO(owner): موارد واقعی را تأیید و اضافه کنید]"],
    primary: { label: "رزرو جلسه عکاسی", href: "/fa#contactus" },
    secondary: { label: "مشاهده نمونه‌کارها", href: "#portfolio" },
  },
  faq: {
    eyebrow: "سوالات متداول",
    heading: "سوالات درباره عکاسی غذا",
    items: [
      {
        q: "عکاسی غذا در ایروان چقدر هزینه دارد؟",
        a: `عکاسی غذا از ${FROM("fa")} برای هر عکس شروع می‌شود. پکیج‌های بزرگ‌تر و سایر عکاسی‌ها در صفحه قیمت‌ها فهرست شده‌اند.`,
        link: { text: "صفحه قیمت‌ها", href: "/fa/pricing" },
      },
    ],
  },
  finalCta: { heading: "آماده عکس‌های غذایی هستید که می‌فروشند؟", text: "درباره منو و محل استفاده از عکس‌ها برایمان بنویسید. با یک پیشنهاد قیمت مکتوب پاسخ می‌دهیم.", button: { label: "رزرو جلسه عکاسی", href: "/fa#contactus" } },
  related: [relatedFor("fa", "photography"), relatedFor("fa", "product"), relatedFor("fa", "event")],
};
