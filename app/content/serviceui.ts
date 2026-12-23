import type { SiteLang } from "../lib/lang";

/** Small UI strings shared by every service page (breadcrumb, related services, hero). English is what the site always had. */
export type ServiceUi = {
  home: string;
  breadcrumb: string;
  pricing: string;
  keepExploring: string;
  related: string;
  learnMore: string;
  scroll: string;
  stripAria: string;
};

// TODO(owner): Armenian and Persian values are NOT reviewed by a native speaker.
export const SERVICE_UI: Record<SiteLang, ServiceUi> = {
  en: { home: "Home", breadcrumb: "Breadcrumb", pricing: "Pricing", keepExploring: "Keep exploring", related: "Related services", learnMore: "Learn more", scroll: "Scroll", stripAria: "Photography portfolio highlights" },
  hy: { home: "Գլխավոր", breadcrumb: "Էջի ուղի", pricing: "Գներ", keepExploring: "Շարունակեք ծանոթանալ", related: "Առնչվող ծառայություններ", learnMore: "Իմանալ ավելին", scroll: "Ոլորել", stripAria: "Լուսանկարչական աշխատանքների ընտրանի" },
  fa: { home: "خانه", breadcrumb: "مسیر صفحه", pricing: "قیمت‌ها", keepExploring: "ادامه کاوش", related: "خدمات مرتبط", learnMore: "اطلاعات بیشتر", scroll: "اسکرول", stripAria: "نمونه‌کارهای برگزیده عکاسی" },
};
