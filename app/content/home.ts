import { SITE } from "../config/site";

/** Home page copy. Editable without touching JSX. */
export const HOME = {
  path: "/",
  seo: {
    title: "Web Design & Photography in Yerevan | Nofeh Code Studio",
    description:
      "Yerevan studio for websites, mobile apps, brand photography and marketing strategy. One team to make your business look great and sell more. Get in touch.",
  },
  hero: {
    pill: "Creative & Digital Studio · Yerevan, Armenia",
    brandLine: { brand: SITE.brand, rest: "Code Studio" },
    h1: "Web Design, App Development & Brand Photography in Yerevan",
    subtitle: "Where code feels and images speak",
    primary: { label: "View Our Services", href: "#service" },
    secondary: { label: "Get in Touch", href: "#contactus" },
    scroll: "Scroll",
    scrollAria: "Scroll to learn more",
  },
  about: {
    eyebrow: "About us",
    heading: "Smarter Technology. Stronger Brands. Better Business.",
    accent: "Better Business.",
    // TODO(owner): roles/bios for Amir Berenji and Maral Amirkiantehran and team size were not supplied, so they are left out.
    // Paragraphs are separated by a blank line. The 17+ years are the founder's software engineering experience, not the age of the studio.
    body: "Nofeh Code Studio is a technology and creative studio based in Yerevan, Armenia, bringing together software engineering, photography and digital marketing to help businesses grow.\n\nFrom custom websites and mobile applications to ERP integrations, AI-powered automation and business management systems, we build solutions around real business needs.\n\nCombining over 17 years of our founder’s software engineering experience with creative expertise and marketing strategy, we help businesses simplify operations, strengthen their brands and connect with their customers.",
    closing: "Based in Armenia. Working internationally. Focused on your business.",
    slogan: ["BUILD.", "CAPTURE.", "GROW."],
    // Photo: Vitaly Gariev (@silverkblack) on Unsplash, Unsplash License (free for commercial use, no attribution required).
    // https://unsplash.com/photos/woman-working-on-a-laptop-at-a-desk-5ruK7pUXzrA  (see public/assets/CREDITS.md)
    // Stock photo of a model, NOT a member of the Nofeh team. Replace with a real studio/team photo (4:5, 1200x1500+) when available.
    image: "/assets/about-studio.jpg",
    imageAlt: "Woman holding a tablet in a bright office with large windows and plants",
  },
  services: {
    eyebrow: "What we do",
    heading: "Our Services",
    startProject: "Start a Project",
    cards: [
      {
        img: "/assets/websitedesign.jpg",
        alt: "Website and mobile app design project on a laptop and phone",
        title: "Website and app design",
        description: "Custom websites, mobile apps and business systems that load fast, work on every phone and bring in customers.",
        href: "/webdesign",
      },
      {
        img: "/assets/brandphotography.jpg",
        alt: "Brand photography shoot by Nofeh Code Studio in Yerevan",
        title: "Brand photography",
        description: "Professional photos of your brand, products, food, properties and events that build trust and help you sell.",
        href: "/photography",
      },
      {
        img: "/assets/marketing.jpg",
        alt: "Marketing strategy planning session with notes and charts",
        title: "Marketing strategy",
        description: "Audience research, positioning and channel plans, so your marketing has a clear purpose.",
        href: "/marketing",
      },
    ],
    photographyLinks: {
      heading: "Photography specialities",
      items: [
        { href: "/photography/product", label: "Product photography" },
        { href: "/photography/property", label: "Real estate & interior photography" },
        { href: "/photography/event", label: "Event photography" },
      ],
    },
  },
  stats: [
    { to: SITE.stats.clientWebsites, suffix: "+", label: "Client websites live" },
    { to: SITE.stats.coreDisciplines, suffix: "", label: "Core disciplines" },
    { to: SITE.stats.photographySpecialities, suffix: "", label: "Photography specialities" },
  ],
  contact: {
    eyebrow: "Contact",
    /** The H2 is "<before><accent>"; the accent part is orange. */
    h2: { before: "Get in ", accent: "Touch" },
    emailCta: "Email Us",
    labels: { phone: "Phone", email: "Email", hours: "Business Hours", follow: "Follow Us" },
    hours: { display: SITE.hours.display as string, closed: SITE.hours.closedNote as string },
    paragraphs: [
      "Planning photography, a new website or app, or a marketing strategy? Tell us about your business and what you want to achieve. We will reply with clear next steps.",
      "Visit our studio in Yerevan, call us or send a message. We work Monday to Friday, in English, Armenian and Persian.",
    ],
  },
};

/** The shape every language's home copy must have. A missing field is a type error, so the build fails. */
export type HomeContent = typeof HOME;
