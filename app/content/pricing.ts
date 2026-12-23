import type { SiteLang } from "../lib/lang";
import type { BundleId, ExtraId, PhotoId, PlanId } from "./pricing.data";
import { PRICING_HY } from "./pricing.hy";
import { PRICING_FA } from "./pricing.fa";

/**
 * Text of the Pricing page in each language. Numbers are NOT here: they come from pricing.data.ts and are
 * inserted with {placeholders}. TODO(owner): the Armenian and Persian copy has not been reviewed by a native speaker.
 */
export type PricingText = {
  seo: { title: string; description: string };
  crumb: string;
  hero: {
    market: string;
    h1: string;
    accentWords: number;
    subtitle: string;
    description: string;
    primary: string;
    secondary: string;
    chips: [string, string, string];
    image: string;
  };
  websites: {
    eyebrow: string;
    heading: string;
    text: string;
    toggleAria: string;
    monthly: string;
    onetime: string;
    perMonth: string;
    total12: string;
    oneTimeFrom: string;
    monthlyNote: string;
    recommended: string;
    includesLabel: string;
    viewAll: string;
    hideAll: string;
    conditionsHeading: string;
    conditions: string[];
    plans: Record<PlanId, { name: string; tagline: string; top: string[]; more: string[]; monthlyIncludes: string[]; cta: string }>;
    /** "{minutes} minutes of monthly content updates" */
    updates: string;
  };
  photography: {
    eyebrow: string;
    heading: string;
    text: string;
    cta: string;
    note: string;
    plans: Record<PhotoId, { name: string; items: string[] }>;
    galleryAlt: string[];
  };
  bundles: {
    eyebrow: string;
    heading: string;
    text: string;
    separate: string;
    packagePrice: string;
    save: string;
    recommended: string;
    includesLabel: string;
    monthlyToggle: string;
    /** "{initial}", "{monthly}", "{total}" */
    monthlyText: string;
    visualAlt: string;
    plans: Record<BundleId, { name: string; includes: string[]; cta: string }>;
  };
  extras: {
    eyebrow: string;
    heading: string;
    text: string;
    from: string;
    quote: string;
    perMonth: string;
    perPhoto: string;
    groups: { digital: string; photography: string; custom: string };
    names: Record<ExtraId, string>;
    cta: string;
  };
  faq: { eyebrow: string; heading: string; items: { q: string; a: string }[] };
  /** WhatsApp message templates. {item} = package or service name. */
  enquiry: { package: string; consultation: string };
};

const EN: PricingText = {
  seo: {
    title: "Website & Photography Prices in Armenia | Nofeh",
    description: "Website development, product photography and business packages in Armenia. Websites from 14,900 AMD per month. See the plans and ask for a quote.",
  },
  crumb: "Pricing",
  hero: {
    market: "Armenia • Prices in AMD",
    h1: "Simple Pricing. Powerful Possibilities.",
    accentWords: 2,
    subtitle: "Websites from 14,900 AMD per month",
    description: "Choose the right combination of website development, professional photography and digital solutions for your business.",
    primary: "Explore Packages",
    secondary: "Free Consultation",
    chips: ["Website development", "Product photography", "Business growth"],
    image: "/assets/websitedesign.jpg",
  },
  websites: {
    eyebrow: "Websites",
    heading: "Website Development",
    text: "Choose monthly payments or a one-time purchase.",
    toggleAria: "Payment option",
    monthly: "Monthly Payments",
    onetime: "One-Time Purchase",
    perMonth: "/month",
    total12: "12-month total",
    oneTimeFrom: "One-time purchase: from",
    monthlyNote: "12 monthly payments",
    recommended: "Recommended",
    includesLabel: "Monthly plan includes",
    viewAll: "View all features",
    hideAll: "Hide features",
    conditionsHeading: "Payment details",
    conditions: [
      "12 monthly payments are required.",
      "Website ownership is transferred after the 12 payments are completed, subject to the agreed licensing terms.",
      "One-time purchases start with a 50% initial deposit.",
      "Domain registration is separate.",
      "Hosting is separate for one-time purchases.",
      "Additional languages and custom integrations are quoted separately.",
    ],
    updates: "{minutes} minutes of monthly content updates",
    plans: {
      starter: {
        name: "Starter",
        tagline: "Everything you need to be found online.",
        top: ["Professional one-page website", "Mobile-responsive design", "Product or service gallery", "Contact form"],
        more: ["Google Maps", "WhatsApp integration", "Basic SEO", "One language"],
        monthlyIncludes: ["Standard hosting", "SSL certificate", "Basic support"],
        cta: "Get Started",
      },
      business: {
        name: "Business",
        tagline: "For businesses ready to attract more customers.",
        top: ["Up to 5 website pages", "Content management dashboard", "Standard online booking", "Calendar and scheduling"],
        more: ["Up to 3 booking staff members", "Contact forms", "Google Maps", "WhatsApp integration", "Initial SEO", "Website analytics", "One language"],
        monthlyIncludes: ["Standard hosting", "SSL certificate", "Technical support"],
        cta: "Choose Business",
      },
      premium: {
        name: "Premium",
        tagline: "Start selling online with a professional store.",
        top: ["Professional e-commerce website", "Up to 10 standard content pages", "Product categories and management", "Shopping cart and standard checkout"],
        more: ["Order management", "Customer management", "Admin dashboard", "Initial entry of 20 products", "Initial SEO", "Website analytics", "One language"],
        monthlyIncludes: ["Standard hosting", "SSL certificate", "Priority support"],
        cta: "Launch Your Store",
      },
    },
  },
  photography: {
    eyebrow: "Photography",
    heading: "Professional Product Photography",
    text: "Show your products at their best.",
    cta: "Book a Photoshoot",
    note: "Photography is priced separately from websites. Buy both together in a package below to save.",
    plans: {
      basic: { name: "Basic", items: ["5 products", "10 edited photos", "Simple background", "Standard retouching"] },
      business: { name: "Business", items: ["15 products", "30 edited photos", "Studio lighting", "Standard retouching", "Website and social media exports"] },
      premium: { name: "Premium", items: ["25 products", "50 edited photos", "Professional studio lighting", "Standard retouching", "Website and social media exports"] },
    },
    galleryAlt: [
      "Purple and teal resin fountain pen on a patterned notebook",
      "Fountain pen with a gold-flecked blue barrel on a star-chart background",
      "Resin fountain pens beside a teacup and ornate silver trinkets",
      "Teal and violet fountain pens on white notepads",
    ],
  },
  bundles: {
    eyebrow: "Packages",
    heading: "Website + Photography",
    text: "Everything you need to launch your business online, together in one package.",
    separate: "Separate price",
    packagePrice: "Package price",
    save: "Save {amount}",
    recommended: "Recommended",
    includesLabel: "Includes",
    monthlyToggle: "Monthly payment option",
    monthlyText: "{initial} initial photography payment + {monthly}/month for 12 months. Total: {total}.",
    visualAlt: "A website showing product photography",
    plans: {
      launch: { name: "Nofeh Launch", includes: ["Starter website", "One-page responsive website", "Contact form", "5 products", "10 edited product photos"], cta: "Choose Launch" },
      growth: { name: "Nofeh Growth", includes: ["Business website", "Up to 5 pages", "Standard online booking", "Management dashboard", "15 products", "30 edited product photos"], cta: "Choose Growth" },
      complete: { name: "Nofeh Complete", includes: ["E-commerce website", "Product management", "Shopping cart", "Order management", "25 products", "50 edited product photos", "Initial entry of up to 20 products"], cta: "Choose Complete" },
    },
  },
  extras: {
    eyebrow: "More services",
    heading: "Additional Services",
    text: "Add what your business needs. Open a category to see the prices.",
    from: "From",
    quote: "Request a Quote",
    perMonth: "/month",
    perPhoto: "/photo",
    groups: { digital: "Digital & AI", photography: "More photography", custom: "Custom development" },
    names: {
      social: "Social Media Management",
      automation: "AI & Business Automation",
      chatbot: "AI Website Chatbot",
      warehouse: "Warehouse Integration",
      whatsappAi: "WhatsApp AI Assistant",
      language: "Additional Website Language",
      gateway: "Payment Gateway Integration",
      food: "Food Photography",
      realestate: "Real Estate Photography",
      creative: "Creative Advertising Photography",
      software: "Custom Software Development",
      mobile: "Mobile Application Development",
      crm: "CRM & ERP Systems",
      advancedAi: "Advanced AI Solutions",
    },
    cta: "Ask about a service",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Pricing Questions",
    items: [
      { q: "What is included in the monthly payment?", a: "Your website plus, every month, standard hosting, an SSL certificate, support and monthly content updates (15, 30 or 60 minutes, depending on the plan)." },
      { q: "What is the difference between monthly and one-time payment?", a: "Monthly: 12 payments, with hosting, SSL, support and content updates included. One-time: a single purchase from 119,000 AMD, starting with a 50% initial deposit; hosting is separate." },
      { q: "Do I own my website after 12 payments?", a: "Website ownership is transferred after the 12 monthly payments are completed, subject to the agreed licensing terms." },
      { q: "Is hosting included?", a: "Yes with monthly payments (standard hosting). For one-time purchases, hosting is separate." },
      { q: "Is domain registration included?", a: "No. Domain registration is separate." },
      { q: "Can I upgrade my website?", a: "Yes, talk to us about moving to a larger plan or adding features. Additional languages and custom integrations are quoted separately." },
      { q: "Can I order photography separately?", a: "Yes. Product photography starts at 24,900 AMD and can be ordered on its own or together with a website in a package." },
      { q: "Can you integrate my existing business software?", a: "Yes. Integrations such as warehouse integration start from 149,000 AMD, and custom integrations are quoted separately." },
      { q: "What happens after the first year?", a: "Your plan can continue with optional maintenance: Starter Care 7,900 AMD/month, Business Care 14,900 AMD/month or Premium Care 24,900 AMD/month." },
    ],
  },
  enquiry: {
    package: "Hello Nofeh Code Studio, I would like to ask about: {item}",
    consultation: "Hello Nofeh Code Studio, I would like a free consultation about pricing.",
  },
};

export const PRICING_TEXT: Record<SiteLang, PricingText> = { en: EN, hy: PRICING_HY, fa: PRICING_FA };
