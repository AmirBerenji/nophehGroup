import type { SiteLang } from "../lib/lang";

/**
 * Text of the shared site chrome (menu, footer, language switcher, 404) in each language.
 * The English values are exactly the strings the site always had.
 *
 * TODO(owner): the Armenian and Persian values are NOT reviewed by a native speaker.
 */
export type Chrome = {
  skip: string;
  mainNav: string;
  homeAria: string;
  openMenu: string;
  closeMenu: string;
  siteMenu: string;
  language: string;
  nav: { home: string; about: string; services: string; pricing: string; contact: string };
  ourServices: string;
  menuServices: {
    photography: string;
    product: string;
    property: string;
    event: string;
    webdesign: string;
    marketing: string;
  };
  consultation: string;
  callUs: string;
  emailUs: string;
  footer: {
    logoAlt: string;
    tagline: string;
    city: string;
    country: string;
    servicesHeading: string;
    services: { webdesign: string; marketing: string; photography: string; product: string; property: string; event: string };
    companyHeading: string;
    company: { home: string; about: string; pricing: string; blog: string; contact: string; privacy: string };
    contactHeading: string;
    studio: string;
    phone: string;
    email: string;
    hours: string;
    hoursText: string | null;
    closedText: string | null;
    viewMap: string;
    social: (network: string) => string;
    rights: string;
  };
  notFound: {
    title: string;
    description: string;
    code: string;
    heading: string;
    body: string;
    contact: string;
    back: string;
  };
};

export const CHROME: Record<SiteLang, Chrome> = {
  en: {
    skip: "Skip to content",
    mainNav: "Main",
    homeAria: "Nofeh Code Studio home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteMenu: "Site menu",
    language: "Language",
    nav: { home: "Home", about: "About", services: "Services", pricing: "Pricing", contact: "Contact" },
    ourServices: "Our services",
    menuServices: {
      photography: "Photography",
      product: "Product",
      property: "Real estate & interior",
      event: "Event",
      webdesign: "Website & app design",
      marketing: "Marketing strategy",
    },
    consultation: "Get a free consultation",
    callUs: "Call us",
    emailUs: "Email us",
    footer: {
      logoAlt: "Nofeh Code Studio logo",
      tagline: "Web design, app development, brand photography and marketing in",
      city: "Yerevan",
      country: "Armenia",
      servicesHeading: "Services",
      services: {
        webdesign: "Website & Mobile App Design",
        marketing: "Marketing Strategy",
        photography: "Brand Photography",
        product: "Product Photography",
        property: "Real Estate & Interior Photography",
        event: "Event Photography",
      },
      companyHeading: "Company",
      company: { home: "Home", about: "About", pricing: "Pricing", blog: "Blog", contact: "Contact", privacy: "Privacy Policy" },
      contactHeading: "Contact",
      studio: "Studio",
      phone: "Phone",
      email: "Email",
      hours: "Hours",
      hoursText: null,
      closedText: null,
      viewMap: "View on Google Maps",
      social: (n) => `Nofeh Code Studio on ${n}`,
      rights: "All rights reserved.",
    },
    notFound: {
      title: "Page not found | Nofeh Code Studio",
      description: "This page does not exist. Browse our services or get in touch with Nofeh Code Studio in Yerevan.",
      code: "Error 404",
      heading: "We couldn’t find that page",
      body: "The link may be old or mistyped. Try one of our services, or get in touch and we will help.",
      contact: "Contact us",
      back: "Back to the home page",
    },
  },
  hy: {
    skip: "Անցնել բովանդակությանը",
    mainNav: "Հիմնական ընտրացանկ",
    homeAria: "Nofeh Code Studio՝ գլխավոր էջ",
    openMenu: "Բացել ընտրացանկը",
    closeMenu: "Փակել ընտրացանկը",
    siteMenu: "Կայքի ընտրացանկ",
    language: "Լեզու",
    nav: { home: "Գլխավոր", about: "Մեր մասին", services: "Ծառայություններ", pricing: "Գներ", contact: "Կապ" },
    ourServices: "Մեր ծառայությունները",
    menuServices: {
      photography: "Լուսանկարահանում",
      product: "Ապրանքներ",
      property: "Անշարժ գույք և ինտերիեր",
      event: "Միջոցառումներ",
      webdesign: "Կայքեր և հավելվածներ",
      marketing: "Մարքեթինգային ռազմավարություն",
    },
    consultation: "Ստանալ անվճար խորհրդատվություն",
    callUs: "Զանգահարել",
    emailUs: "Գրել մեզ",
    footer: {
      logoAlt: "Nofeh Code Studio-ի լոգոն",
      tagline: "Կայքերի պատրաստում, հավելվածների մշակում, բրենդի լուսանկարահանում և մարքեթինգ՝",
      city: "Երևան",
      country: "Հայաստան",
      servicesHeading: "Ծառայություններ",
      services: {
        webdesign: "Կայքերի պատրաստում և բջջային հավելվածների մշակում",
        marketing: "Մարքեթինգային ռազմավարություն",
        photography: "Բրենդի լուսանկարահանում",
        product: "Ապրանքների լուսանկարահանում",
        property: "Անշարժ գույքի և ինտերիերի լուսանկարահանում",
        event: "Միջոցառումների լուսանկարահանում",
      },
      companyHeading: "Ընկերություն",
      company: { home: "Գլխավոր", about: "Մեր մասին", pricing: "Գներ", blog: "Բլոգ", contact: "Կապ մեզ հետ", privacy: "Privacy Policy" },
      contactHeading: "Կապ",
      studio: "Ստուդիա",
      phone: "Հեռախոս",
      email: "Էլ. փոստ",
      hours: "Աշխատանքային ժամեր",
      hoursText: "Երկուշաբթի – Ուրբաթ՝ 8:00 – 19:00",
      closedText: "Շաբաթ և կիրակի՝ փակ է",
      viewMap: "Բացել Google Maps-ում",
      social: (n) => `Nofeh Code Studio-ն ${n}-ում`,
      rights: "Բոլոր իրավունքները պաշտպանված են։",
    },
    notFound: {
      title: "Էջը չի գտնվել | Nofeh Code Studio",
      description: "Այս էջը գոյություն չունի։ Դիտեք մեր ծառայությունները կամ կապվեք Nofeh Code Studio-ի հետ Երևանում։",
      code: "Սխալ 404",
      heading: "Չգտանք այդ էջը",
      body: "Հղումը կարող է հնացած լինել կամ սխալ գրված։ Ընտրեք մեր ծառայություններից որևէ մեկը կամ կապվեք մեզ հետ, և մենք կօգնենք։",
      contact: "Կապ մեզ հետ",
      back: "Վերադառնալ գլխավոր էջ",
    },
  },
  fa: {
    skip: "رفتن به محتوا",
    mainNav: "منوی اصلی",
    homeAria: "Nofeh Code Studio، صفحه اصلی",
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    siteMenu: "منوی سایت",
    language: "زبان",
    nav: { home: "خانه", about: "درباره ما", services: "خدمات", pricing: "قیمت‌ها", contact: "تماس" },
    ourServices: "خدمات ما",
    menuServices: {
      photography: "عکاسی",
      product: "محصول",
      property: "املاک و دکوراسیون",
      event: "مراسم و رویداد",
      webdesign: "طراحی سایت و اپلیکیشن",
      marketing: "استراتژی بازاریابی",
    },
    consultation: "دریافت مشاوره رایگان",
    callUs: "تماس تلفنی",
    emailUs: "ارسال ایمیل",
    footer: {
      logoAlt: "لوگوی Nofeh Code Studio",
      tagline: "طراحی سایت، توسعه اپلیکیشن، عکاسی برند و بازاریابی در",
      city: "ایروان",
      country: "ارمنستان",
      servicesHeading: "خدمات",
      services: {
        webdesign: "طراحی سایت و اپلیکیشن موبایل",
        marketing: "استراتژی بازاریابی",
        photography: "عکاسی برند",
        product: "عکاسی محصول",
        property: "عکاسی املاک و دکوراسیون",
        event: "عکاسی مراسم و رویداد",
      },
      companyHeading: "شرکت",
      company: { home: "خانه", about: "درباره ما", pricing: "قیمت‌ها", blog: "وبلاگ", contact: "تماس با ما", privacy: "Privacy Policy" },
      contactHeading: "تماس",
      studio: "استودیو",
      phone: "تلفن",
      email: "ایمیل",
      hours: "ساعت کاری",
      hoursText: "دوشنبه تا جمعه، ۸:۰۰ تا ۱۹:۰۰",
      closedText: "شنبه و یکشنبه تعطیل است",
      viewMap: "مشاهده در Google Maps",
      social: (n) => `Nofeh Code Studio در ${n}`,
      rights: "تمامی حقوق محفوظ است.",
    },
    notFound: {
      title: "صفحه پیدا نشد | Nofeh Code Studio",
      description: "این صفحه وجود ندارد. خدمات ما را ببینید یا با Nofeh Code Studio در ایروان تماس بگیرید.",
      code: "خطای ۴۰۴",
      heading: "این صفحه را پیدا نکردیم",
      body: "ممکن است پیوند قدیمی باشد یا اشتباه نوشته شده باشد. یکی از خدمات ما را انتخاب کنید یا با ما تماس بگیرید تا کمک کنیم.",
      contact: "تماس با ما",
      back: "بازگشت به صفحه اصلی",
    },
  },
};
