import type { SiteLang } from "../lib/lang";

// TODO(owner): Armenian and Persian values are NOT reviewed by a native speaker.

export type GalleryUi = {
  galleries: { product: string; property: string; event: string };
  navAria: string;
  count: (n: number) => string;
  loadMore: (shown: number, total: number) => string;
  open: (n: number) => string;
  viewer: string;
  close: string;
  prev: string;
  next: string;
  photoOf: (n: number, total: number) => string;
  all: string;
  /** visible labels for the event filter; the filter KEYS stay English (they come from the gallery data) */
  categories: Record<string, string>;
};

const faDigits = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export const GALLERY_UI: Record<SiteLang, GalleryUi> = {
  en: {
    galleries: { product: "Product", property: "Property", event: "Events" },
    navAria: "Photography galleries",
    count: (n) => `${n} photo${n === 1 ? "" : "s"}`,
    loadMore: (s, t) => `Load more photos (${s} of ${t})`,
    open: (n) => `Open photo ${n} in full screen`,
    viewer: "Photo viewer",
    close: "Close photo viewer",
    prev: "Previous image",
    next: "Next image",
    photoOf: (n, t) => `Photo ${n} / ${t}`,
    all: "All",
    categories: {},
  },
  hy: {
    galleries: { product: "Ապրանքներ", property: "Անշարժ գույք", event: "Միջոցառումներ" },
    navAria: "Լուսանկարչական պատկերասրահներ",
    count: (n) => `${n} լուսանկար`,
    loadMore: (s, t) => `Բեռնել ավելի շատ լուսանկարներ (${s}՝ ${t}-ից)`,
    open: (n) => `Բացել ${n}-րդ լուսանկարը ամբողջ էկրանով`,
    viewer: "Լուսանկարների դիտարկիչ",
    close: "Փակել լուսանկարների դիտարկիչը",
    prev: "Նախորդ պատկերը",
    next: "Հաջորդ պատկերը",
    photoOf: (n, t) => `Լուսանկար ${n} / ${t}`,
    all: "Բոլորը",
    categories: { Conference: "Կոնֆերանս", Workshop: "Աշխատարան", Seminar: "Սեմինար" },
  },
  fa: {
    galleries: { product: "محصول", property: "املاک", event: "رویدادها" },
    navAria: "گالری‌های عکاسی",
    count: (n) => `${faDigits(n)} عکس`,
    loadMore: (s, t) => `نمایش عکس‌های بیشتر (${faDigits(s)} از ${faDigits(t)})`,
    open: (n) => `باز کردن عکس ${faDigits(n)} در تمام‌صفحه`,
    viewer: "نمایشگر عکس",
    close: "بستن نمایشگر عکس",
    prev: "تصویر قبلی",
    next: "تصویر بعدی",
    photoOf: (n, t) => `عکس ${faDigits(n)} / ${faDigits(t)}`,
    all: "همه",
    categories: { Conference: "کنفرانس", Workshop: "کارگاه", Seminar: "سمینار" },
  },
};

export const BACK_LABEL: Record<SiteLang, string> = {
  en: "Back to Photography",
  hy: "Վերադառնալ լուսանկարահանմանը",
  fa: "بازگشت به عکاسی",
};

/** Short breadcrumb names for the photography pages. */
export const PHOTO_CRUMB: Record<SiteLang, { photography: string; product: string; property: string; event: string }> = {
  en: { photography: "Photography", product: "Product Photography", property: "Real Estate & Interior Photography", event: "Event Photography" },
  hy: { photography: "Լուսանկարահանում", product: "Ապրանքների լուսանկարահանում", property: "Անշարժ գույքի և ինտերիերի լուսանկարահանում", event: "Միջոցառումների լուսանկարահանում" },
  fa: { photography: "عکاسی", product: "عکاسی محصول", property: "عکاسی املاک و فضای داخلی", event: "عکاسی مراسم و رویداد" },
};

/** The three category cards on /photography and the swipe strip in every photography hero. */
export const PHOTO_CARDS: Record<SiteLang, { product: CardText; property: CardText; event: CardText }> = {
  en: {
    product: { title: "Product Photography", alt: "Product photography of fountain pens styled on a desk", description: "Clean, detail-focused shots that make your products sell themselves." },
    property: { title: "Real Estate & Interior Photography", alt: "Real estate and interior photography of a bright living room", description: "Real estate and interior photos that highlight every space at its best." },
    event: { title: "Event Photography", alt: "Event photography of a cultural festival crowd", description: "Candid, high-energy coverage that captures the moments that matter." },
  },
  hy: {
    product: { title: "Ապրանքների լուսանկարահանում", alt: "Գրասեղանին դասավորված ավտոմատ գրիչների ապրանքային լուսանկար", description: "Մաքուր, մանրամասներին կենտրոնացած կադրեր, որոնք ձեր ապրանքներին օգնում են ինքնուրույն վաճառվել։" },
    property: { title: "Անշարժ գույքի և ինտերիերի լուսանկարահանում", alt: "Պայծառ հյուրասենյակի անշարժ գույքի և ինտերիերի լուսանկար", description: "Անշարժ գույքի և ինտերիերի լուսանկարներ, որոնք յուրաքանչյուր տարածք ցույց են տալիս լավագույն տեսքով։" },
    event: { title: "Միջոցառումների լուսանկարահանում", alt: "Մշակութային փառատոնի ամբոխի լուսանկար", description: "Բնական, եռանդուն լուսաբանում, որը ֆիքսում է կարևոր պահերը։" },
  },
  fa: {
    product: { title: "عکاسی محصول", alt: "عکس محصول: خودنویس‌هایی که روی میز چیده شده‌اند", description: "عکس‌های تمیز و جزئیات‌محور که محصولات شما را خودشان می‌فروشند." },
    property: { title: "عکاسی املاک و فضای داخلی", alt: "عکاسی املاک و فضای داخلی یک اتاق نشیمن روشن", description: "عکس‌های املاک و فضای داخلی که هر فضا را در بهترین حالتش نشان می‌دهند." },
    event: { title: "عکاسی مراسم و رویداد", alt: "عکاسی رویداد از جمعیت یک جشنواره فرهنگی", description: "پوشش طبیعی و پرانرژی که لحظه‌های مهم را ثبت می‌کند." },
  },
};
type CardText = { title: string; alt: string; description: string };

export const PHOTO_STRIP_TEXT: Record<SiteLang, { product: { label: string; alt: string }; property: { label: string; alt: string }; event: { label: string; alt: string } }> = {
  en: {
    product: { label: "Product photography", alt: "Product photography set-up with fountain pens on a styled desk" },
    property: { label: "Real estate & interior", alt: "Bright modern apartment interior photographed for a property listing" },
    event: { label: "Event photography", alt: "Event photography at a public cultural gathering" },
  },
  hy: {
    product: { label: "Ապրանքների լուսանկարահանում", alt: "Ապրանքների լուսանկարահանում՝ ավտոմատ գրիչներ ոճավորված գրասեղանի վրա" },
    property: { label: "Անշարժ գույք և ինտերիեր", alt: "Անշարժ գույքի հայտարարության համար նկարահանված պայծառ ժամանակակից բնակարանի ինտերիեր" },
    event: { label: "Միջոցառումների լուսանկարահանում", alt: "Միջոցառման լուսանկարահանում հանրային մշակութային հավաքի ժամանակ" },
  },
  fa: {
    product: { label: "عکاسی محصول", alt: "عکاسی محصول: خودنویس‌ها روی یک میز آراسته" },
    property: { label: "املاک و فضای داخلی", alt: "فضای داخلی یک آپارتمان روشن و مدرن که برای آگهی ملک عکاسی شده" },
    event: { label: "عکاسی رویداد", alt: "عکاسی رویداد در یک گردهمایی فرهنگی عمومی" },
  },
};
