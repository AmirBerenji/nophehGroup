import { HOME, type HomeContent } from "./home";

/**
 * Persian (Farsi) home page copy.
 * TODO(owner): not reviewed by a native speaker. Slogan, names and glossary terms are marked in docs/translation-review.md.
 * Names stay in Latin letters until the owner confirms the Persian spelling of "Amir Berenji" and "Maral Amirkiantehran".
 */
export const HOME_FA: HomeContent = {
  path: "/fa",
  seo: {
    title: "طراحی سایت و عکاسی در ایروان | Nofeh Code Studio",
    description:
      "استودیوی ایروان برای طراحی سایت، اپلیکیشن موبایل، عکاسی برند و استراتژی بازاریابی. یک تیم برای دیده‌شدن و فروش بیشتر. تماس بگیرید.",
  },
  hero: {
    pill: "استودیوی خلاق و دیجیتال · ایروان، ارمنستان",
    brandLine: HOME.hero.brandLine,
    h1: "طراحی سایت، توسعه اپلیکیشن و عکاسی برند در ایروان",
    // Slogan option 1 of 3 (see the review list for the others).
    subtitle: "جایی که کد حس دارد و تصویر حرف می‌زند",
    primary: { label: "مشاهده خدمات ما", href: "#service" },
    secondary: { label: "با ما تماس بگیرید", href: "#contactus" },
    scroll: "ادامه",
    scrollAria: "پایین بروید تا بیشتر بدانید",
  },
  about: {
    eyebrow: "درباره ما",
    heading: "فناوری هوشمندتر. برندهای قوی‌تر. کسب‌وکار بهتر.",
    accent: "کسب‌وکار بهتر.",
    // Paragraphs are separated by a blank line. The 17+ years are the founder's software engineering experience, not the age of the studio.
    body: "Nofeh Code Studio یک استودیوی فناوری و خلاق در ایروان، ارمنستان است که مهندسی نرم‌افزار، عکاسی و بازاریابی دیجیتال را کنار هم می‌آورد تا به رشد کسب‌وکارها کمک کند.\n\nاز وب‌سایت‌ها و اپلیکیشن‌های موبایل سفارشی گرفته تا یکپارچه‌سازی ERP، اتوماسیون مبتنی بر هوش مصنوعی و سیستم‌های مدیریت کسب‌وکار، راه‌حل‌ها را بر اساس نیازهای واقعی کسب‌وکار می‌سازیم.\n\nبا ترکیب بیش از ۱۷ سال تجربه مهندسی نرم‌افزار بنیان‌گذار ما با تخصص خلاق و استراتژی بازاریابی، به کسب‌وکارها کمک می‌کنیم عملیات خود را ساده کنند، برند خود را تقویت کنند و با مشتریان‌شان ارتباط بگیرند.",
    closing: "مستقر در ارمنستان. فعال در سطح بین‌المللی. متمرکز بر کسب‌وکار شما.",
    slogan: ["BUILD.", "CAPTURE.", "GROW."],
    image: HOME.about.image,
    imageAlt: "زنی با تبلت در دست در یک دفتر روشن با پنجره‌های بزرگ و گیاهان",
  },
  services: {
    eyebrow: "کاری که انجام می‌دهیم",
    heading: "خدمات ما",
    startProject: "شروع پروژه",
    cards: [
      {
        img: HOME.services.cards[0].img,
        alt: "پروژه طراحی وب‌سایت و اپلیکیشن موبایل روی لپ‌تاپ و گوشی",
        title: "طراحی سایت و اپلیکیشن",
        description:
          "وب‌سایت، اپلیکیشن موبایل و سیستم‌های کسب‌وکار سفارشی که سریع باز می‌شوند، روی هر گوشی خوب کار می‌کنند و برایتان مشتری می‌آورند.",
        href: HOME.services.cards[0].href,
      },
      {
        img: HOME.services.cards[1].img,
        alt: "جلسه عکاسی برند توسط Nofeh Code Studio در ایروان",
        title: "عکاسی برند",
        description:
          "عکس‌های حرفه‌ای از برند، محصولات، غذا، املاک و رویدادهای شما که اعتماد می‌سازند و به فروش کمک می‌کنند.",
        href: HOME.services.cards[1].href,
      },
      {
        img: HOME.services.cards[2].img,
        alt: "جلسه برنامه‌ریزی استراتژی بازاریابی با یادداشت‌ها و نمودارها",
        title: "استراتژی بازاریابی",
        description:
          "تحقیق درباره مخاطب، جایگاه‌یابی برند و برنامه کانال‌ها، تا بازاریابی شما هدفی روشن داشته باشد.",
        href: HOME.services.cards[2].href,
      },
    ],
    photographyLinks: {
      heading: "تخصص‌های عکاسی",
      items: [
        { href: HOME.services.photographyLinks.items[0].href, label: "عکاسی محصول" },
        { href: HOME.services.photographyLinks.items[1].href, label: "عکاسی املاک و دکوراسیون داخلی" },
        { href: HOME.services.photographyLinks.items[2].href, label: "عکاسی مراسم و رویداد" },
      ],
    },
  },
  stats: [
    { to: HOME.stats[0].to, suffix: HOME.stats[0].suffix, label: "وب‌سایت فعال برای مشتریان" },
    { to: HOME.stats[1].to, suffix: HOME.stats[1].suffix, label: "حوزه اصلی کاری" },
    { to: HOME.stats[2].to, suffix: HOME.stats[2].suffix, label: "تخصص عکاسی" },
  ],
  contact: {
    eyebrow: "تماس",
    h2: { before: "با ما ", accent: "تماس بگیرید" },
    emailCta: "ارسال ایمیل",
    labels: { phone: "تلفن", email: "ایمیل", hours: "ساعت کاری", follow: "ما را دنبال کنید" },
    hours: { display: "دوشنبه تا جمعه، ۸:۰۰ تا ۱۹:۰۰", closed: "شنبه و یکشنبه تعطیل است" },
    paragraphs: [
      "قصد عکاسی، ساخت وب‌سایت یا اپلیکیشن جدید، یا تدوین استراتژی بازاریابی دارید؟ از کسب‌وکار و هدف‌هایتان برای ما بنویسید. ما با گام‌های بعدی روشن پاسخ می‌دهیم.",
      "به استودیوی ما در ایروان سر بزنید، تماس بگیرید یا پیام بفرستید. ما دوشنبه تا جمعه، به زبان‌های انگلیسی، ارمنی و فارسی کار می‌کنیم.",
    ],
  },
};
