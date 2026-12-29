import { PHOTO, WEBSITE } from "./pricing.data";
import { formatAmd } from "../lib/pricing";
import type { SiteLang } from "../lib/lang";

/**
 * Short pointer to the pricing page, shown in the main content of the service pages.
 * Prices are filled from pricing.data.ts (the single source of truth); services without a published price keep "written quote".
 * TODO(owner): the Armenian and Persian copy is not reviewed by a native speaker.
 */
export type CalloutKind = "webdesign" | "marketing" | "photography" | "product" | "property" | "event";

type Callout = { heading: string; body: string; link: string };

const web = (l: SiteLang) => ({ m: formatAmd(WEBSITE.starter.monthly, l), o: formatAmd(WEBSITE.starter.oneTimeFrom, l) });
const photo = (l: SiteLang) => ({ p: formatAmd(PHOTO.basic.price, l), n: PHOTO.basic.products, f: PHOTO.basic.photos });

export function calloutFor(kind: CalloutKind, lang: SiteLang): Callout {
  const w = web(lang);
  const p = photo(lang);
  if (lang === "hy") {
    const h = "Գներ և փաթեթներ";
    switch (kind) {
      case "webdesign":
        return { heading: h, body: `Կայքերը սկսվում են ամսական ${w.m}-ից՝ 12 ամսվա ընթացքում, կամ ${w.o}-ից՝ միանվագ գնման դեպքում։ Հատուկ գործառույթները և բջջային հավելվածները գնահատվում են առանձին։`, link: "Տեսնել կայքերի գները" };
      case "marketing":
        return { heading: h, body: "Մարքեթինգային խորհրդատվությունը գնահատվում է գրավոր՝ կարճ բրիֆից հետո։ Մեր գների էջում նշված են կայքերի պլանները, լուսանկարչական փաթեթները և լրացուցիչ ծառայությունները։", link: "Տեսնել գների էջը" };
      case "photography":
      case "product":
        return { heading: h, body: `Ապրանքների լուսանկարչությունը սկսվում է ${p.p}-ից՝ ${p.n} ապրանքի և ${p.f} մշակված լուսանկարի համար։ Մյուս նկարահանումները գնահատվում են գրավոր։`, link: "Տեսնել լուսանկարչության գները" };
      default:
        return { heading: h, body: "Այս նկարահանման գինը կախված է ծավալից, և մենք այն գրավոր ենք ուղարկում։ Ապրանքների լուսանկարչության մեկնարկային գինը և մյուս փաթեթները տեսեք մեր գների էջում։", link: "Տեսնել գների էջը" };
    }
  }
  if (lang === "fa") {
    const h = "قیمت‌ها و پکیج‌ها";
    switch (kind) {
      case "webdesign":
        return { heading: h, body: `وب‌سایت‌ها از ${w.m} در ماه برای ۱۲ ماه، یا از ${w.o} به‌صورت خرید یک‌جا شروع می‌شوند. امکانات سفارشی و اپلیکیشن موبایل جداگانه قیمت‌گذاری می‌شوند.`, link: "مشاهده قیمت وب‌سایت" };
      case "marketing":
        return { heading: h, body: "مشاوره بازاریابی پس از یک بریف کوتاه، به‌صورت مکتوب قیمت‌گذاری می‌شود. پلن‌های وب‌سایت، پکیج‌های عکاسی و خدمات جانبی در صفحه قیمت‌ها آمده‌اند.", link: "مشاهده صفحه قیمت‌ها" };
      case "photography":
      case "product":
        return { heading: h, body: `عکاسی محصول از ${p.p} برای ${p.n} محصول و ${p.f} عکس ویرایش‌شده شروع می‌شود. قیمت سایر عکاسی‌ها به‌صورت مکتوب اعلام می‌شود.`, link: "مشاهده قیمت عکاسی" };
      default:
        return { heading: h, body: "قیمت این نوع عکاسی به حجم کار بستگی دارد و به‌صورت مکتوب اعلام می‌شود. قیمت شروع عکاسی محصول و سایر پکیج‌ها را در صفحه قیمت‌ها ببینید.", link: "مشاهده صفحه قیمت‌ها" };
    }
  }
  const h = "Pricing and packages";
  switch (kind) {
    case "webdesign":
      return { heading: h, body: `Websites start at ${w.m} per month for 12 months, or ${w.o} as a one-time purchase. Custom features and mobile apps are quoted separately.`, link: "See website pricing" };
    case "marketing":
      return { heading: h, body: "Marketing consulting is quoted in writing after a short brief. Our pricing page lists website plans, photography packages and add-ons.", link: "See the pricing page" };
    case "photography":
    case "product":
      return { heading: h, body: `Product photography starts at ${p.p} for ${p.n} products and ${p.f} edited photos. Other shoots are quoted in writing.`, link: "See photography pricing" };
    default:
      return { heading: h, body: "The price of this kind of shoot depends on its scope and is sent as a written quote. The starting price for product photography and our other packages are on the pricing page.", link: "See the pricing page" };
  }
}
