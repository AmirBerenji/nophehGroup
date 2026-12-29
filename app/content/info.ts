import type { SiteLang } from "../lib/lang";

/**
 * About and Contact in English, Armenian and Persian. Only facts that already exist on the site are used
 * (services, languages, founder and partner, address, hours, phone, messengers, email).
 *
 * TODO(owner): not supplied, so deliberately NOT written: founder bio, studio history / years in business, team members,
 * real studio photos, directions to the studio, a contact form endpoint.
 * TODO(owner): the Armenian and Persian copy is not reviewed by a native speaker.
 */
export type InfoText = {
  about: {
    seo: { title: string; description: string };
    crumb: string;
    eyebrow: string;
    title: string;
    /** `{name}`, `{city}`, `{country}`, `{founder}`, `{partner}` are filled in. */
    lead: string;
    whatHeading: string;
    whatIntro: string;
    services: { label: string; href: string; rest: string }[];
    pricingLine: { before: string; link: string; after: string };
    languagesHeading: string;
    /** `{languages}` is filled in. */
    languagesBody: string;
    languageNames: string[];
    whereHeading: string;
    /** `{address}` and `{hours}` are filled in. */
    whereBody: string;
    contactLink: string;
    schemaName: string;
  };
  contact: {
    seo: { title: string; description: string };
    crumb: string;
    eyebrow: string;
    title: string;
    lead: string;
    phone: string;
    messengers: string;
    email: string;
    hours: string;
    hoursText: string;
    closedText: string;
    address: string;
    addressText: string;
    map: string;
    include: string;
    schemaName: string;
  };
  home: string;
};

export const INFO: Record<SiteLang, InfoText> = {
  en: {
    home: "Home",
    about: {
      seo: {
        title: "About Nofeh Code Studio | Yerevan Creative Studio",
        description:
          "Nofeh Code Studio is a Yerevan studio for website and app design, brand photography and marketing strategy, working in English, Armenian and Persian.",
      },
      crumb: "About",
      eyebrow: "About us",
      title: "About Nofeh Code Studio",
      lead: "{name} is a creative and digital studio in {city}, {country}, led by founder {founder} together with {partner}.",
      whatHeading: "What we do",
      whatIntro:
        "Most businesses juggle a photographer, a developer and a marketer who never talk to each other. We bring the three together, so your visuals, technology and strategy fit.",
      services: [
        { label: "Website and mobile app design", href: "/webdesign", rest: ", including CRM and AI automation." },
        { label: "Brand photography", href: "/photography", rest: ": product, real estate and interior, event, food." },
        { label: "Marketing strategy consulting", href: "/marketing", rest: "." },
      ],
      pricingLine: { before: "Starting prices are on our ", link: "pricing page", after: "." },
      languagesHeading: "Languages",
      languagesBody: "We work in {languages}.",
      languageNames: ["English", "Armenian", "Persian"],
      whereHeading: "Where to find us",
      whereBody: "{address}. {hours}.",
      contactLink: "See contact details and map",
      schemaName: "About Nofeh Code Studio",
    },
    contact: {
      seo: {
        title: "Contact Nofeh Code Studio in Yerevan",
        description:
          "Call, email or message Nofeh Code Studio on WhatsApp or Telegram. Find our Yerevan address, map and opening hours, and tell us about your project.",
      },
      crumb: "Contact",
      eyebrow: "Contact",
      title: "Contact Nofeh Code Studio",
      lead: "Tell us what you need: a website or app, a photo shoot or a marketing plan. We reply with next steps and a written quote.",
      phone: "Phone",
      messengers: "WhatsApp and Telegram",
      email: "Email",
      hours: "Business hours",
      hoursText: "Mon – Fri: 8:00 AM – 7:00 PM",
      closedText: "Closed Saturday & Sunday",
      address: "Studio address",
      addressText: "{street}, {city}, {country}",
      map: "Open in Google Maps",
      include:
        "What to include in your message: what you need, your business, and the date you want it done. We usually answer within working hours.",
      schemaName: "Contact Nofeh Code Studio",
    },
  },
  hy: {
    home: "Գլխավոր",
    about: {
      seo: {
        title: "Nofeh Code Studio-ի մասին | Ստուդիա Երևանում",
        description:
          "Nofeh Code Studio-ն Երևանի ստուդիա է՝ կայքերի և հավելվածների ստեղծում, բրենդի լուսանկարչություն և մարքեթինգային ռազմավարություն հայերեն, անգլերեն և պարսկերեն։",
      },
      crumb: "Մեր մասին",
      eyebrow: "Մեր մասին",
      title: "Nofeh Code Studio-ի մասին",
      lead: "{name}-ը ստեղծագործական և թվային ստուդիա է {city}ում՝ հիմնադիր {founder}-ի և {partner}-ի գլխավորությամբ։",
      whatHeading: "Ինչով ենք զբաղվում",
      whatIntro:
        "Շատ բիզնեսներ աշխատում են առանձին լուսանկարչի, ծրագրավորողի և մարքեթոլոգի հետ, որոնք իրար հետ չեն համագործակցում։ Մենք այս երեքը միավորում ենք մեկ թիմում, որպեսզի ձեր վիզուալը, տեխնոլոգիան և ռազմավարությունը համահունչ լինեն։",
      services: [
        { label: "Կայքերի և բջջային հավելվածների ստեղծում", href: "/webdesign", rest: "՝ ներառյալ CRM և արհեստական բանականությամբ ավտոմատացում։" },
        { label: "Բրենդի լուսանկարչություն", href: "/photography", rest: "՝ ապրանքներ, անշարժ գույք և ինտերիեր, միջոցառումներ, սնունդ։" },
        { label: "Մարքեթինգային ռազմավարության խորհրդատվություն", href: "/marketing", rest: "։" },
      ],
      pricingLine: { before: "Մեկնարկային գները տեսեք մեր ", link: "գների էջում", after: "։" },
      languagesHeading: "Լեզուներ",
      languagesBody: "Աշխատում ենք {languages} լեզուներով։",
      languageNames: ["անգլերեն", "հայերեն", "պարսկերեն"],
      whereHeading: "Որտեղ ենք գտնվում",
      whereBody: "{address}։ {hours}։",
      contactLink: "Տեսնել կոնտակտները և քարտեզը",
      schemaName: "Nofeh Code Studio-ի մասին",
    },
    contact: {
      seo: {
        title: "Կապ Nofeh Code Studio-ի հետ | Երևան",
        description:
          "Զանգահարեք, գրեք էլ. փոստով, WhatsApp-ով կամ Telegram-ով։ Տեսեք ստուդիայի հասցեն Երևանում, քարտեզը և աշխատանքային ժամերը։",
      },
      crumb: "Կապ",
      eyebrow: "Կապ",
      title: "Կապ Nofeh Code Studio-ի հետ",
      lead: "Պատմեք, թե ինչ է ձեզ պետք՝ կայք կամ հավելված, լուսանկարահանում թե մարքեթինգային պլան։ Մենք կպատասխանենք հաջորդ քայլերով և գրավոր գնային առաջարկով։",
      phone: "Հեռախոս",
      messengers: "WhatsApp և Telegram",
      email: "Էլ. փոստ",
      hours: "Աշխատանքային ժամեր",
      hoursText: "Երկուշաբթի – Ուրբաթ՝ 8:00 – 19:00",
      closedText: "Շաբաթ և կիրակի՝ փակ է",
      address: "Ստուդիայի հասցե",
      addressText: "{street}, {city}, {country}",
      map: "Բացել Google Maps-ում",
      include:
        "Նամակում նշեք՝ ինչ է ձեզ պետք, ինչ բիզնես ունեք և մինչև երբ եք ուզում ստանալ արդյունքը։ Սովորաբար պատասխանում ենք աշխատանքային ժամերին։",
      schemaName: "Կապ Nofeh Code Studio-ի հետ",
    },
  },
  fa: {
    home: "خانه",
    about: {
      seo: {
        title: "درباره Nofeh Code Studio | استودیو خلاق در ایروان",
        description:
          "Nofeh Code Studio استودیویی در ایروان است برای طراحی وب‌سایت و اپلیکیشن، عکاسی برند و استراتژی بازاریابی، به زبان‌های فارسی، ارمنی و انگلیسی.",
      },
      crumb: "درباره ما",
      eyebrow: "درباره ما",
      title: "درباره Nofeh Code Studio",
      lead: "{name} یک استودیوی خلاق و دیجیتال در {city}، {country} است که با مدیریت بنیان‌گذار آن، {founder}، و در کنار {partner} فعالیت می‌کند.",
      whatHeading: "کار ما چیست",
      whatIntro:
        "بیشتر کسب‌وکارها باید با یک عکاس، یک برنامه‌نویس و یک متخصص بازاریابی کار کنند که با هم هماهنگ نیستند. ما این سه را کنار هم می‌آوریم تا تصویر، فناوری و استراتژی کسب‌وکار شما با هم جور باشند.",
      services: [
        { label: "طراحی وب‌سایت و اپلیکیشن موبایل", href: "/webdesign", rest: "، از جمله CRM و اتوماسیون با هوش مصنوعی." },
        { label: "عکاسی برند", href: "/photography", rest: ": محصول، املاک و دکوراسیون، مراسم و رویداد، غذا." },
        { label: "مشاوره استراتژی بازاریابی", href: "/marketing", rest: "." },
      ],
      pricingLine: { before: "قیمت‌های شروع را در ", link: "صفحه قیمت‌ها", after: " ببینید." },
      languagesHeading: "زبان‌ها",
      languagesBody: "ما به {languages} کار می‌کنیم.",
      languageNames: ["انگلیسی", "ارمنی", "فارسی"],
      whereHeading: "ما را کجا پیدا کنید",
      whereBody: "{address}. {hours}.",
      contactLink: "مشاهده اطلاعات تماس و نقشه",
      schemaName: "درباره Nofeh Code Studio",
    },
    contact: {
      seo: {
        title: "تماس با Nofeh Code Studio | ایروان",
        description:
          "تلفنی، با ایمیل، واتس‌اپ یا تلگرام با ما در ارتباط باشید. نشانی استودیو در ایروان، نقشه و ساعت کاری را ببینید و از پروژه‌تان برایمان بنویسید.",
      },
      crumb: "تماس",
      eyebrow: "تماس",
      title: "تماس با Nofeh Code Studio",
      lead: "بگویید چه نیاز دارید: وب‌سایت یا اپلیکیشن، عکاسی یا برنامه بازاریابی. با مراحل بعدی و یک پیشنهاد قیمت مکتوب پاسخ می‌دهیم.",
      phone: "تلفن",
      messengers: "واتس‌اپ و تلگرام",
      email: "ایمیل",
      hours: "ساعت کاری",
      hoursText: "دوشنبه تا جمعه، ۸:۰۰ تا ۱۹:۰۰",
      closedText: "شنبه و یکشنبه تعطیل است",
      address: "نشانی استودیو",
      addressText: "{street}، {city}، {country}",
      map: "باز کردن در Google Maps",
      include:
        "در پیام خود بنویسید: چه چیزی نیاز دارید، کسب‌وکارتان چیست و تا چه تاریخی به نتیجه نیاز دارید. معمولاً در ساعت کاری پاسخ می‌دهیم.",
      schemaName: "تماس با Nofeh Code Studio",
    },
  },
};
