import type { ServicePageContent } from "./types";
import { RELATED } from "./related";

// COPY v2 (conversion rewrite). Edit strings here only, no JSX changes needed.
// TODO(owner): prices/packages [PRICE], delivery times [DELIVERY TIME], testimonials [TESTIMONIAL] and client results [RESULT] are not supplied, so those sections stay null and never render. Do not type placeholders into rendered text.
export const WEBDESIGN: ServicePageContent = {
  path: "/webdesign",
  seo: {
    "title": "Website & Mobile App Design in Yerevan | Nofeh Code Studio",
    "description": "Custom website and mobile app design in Yerevan that brings in customers: fast, mobile-first, SEO-friendly, plus CRM and AI automation. Get your free quote.",
    "image": "/og-image.jpg"
  },
  schema: {
    "serviceType": "Website and mobile app design and development",
    "name": "Website & Mobile App Design in Yerevan",
    "description": "Custom website and mobile app design and development, custom business systems (warehouse + CRM) and AI + n8n automation for businesses in Yerevan, Armenia."
  },
  hero: {
    "eyebrow": "Website & App Design",
    "h1": "Website & Mobile App Design",
    "accentWords": 1,
    "subtitle": "A website your customers can actually use, and find",
    "description": "A template site that looks like everyone else's does not bring customers. We design and build custom websites and mobile apps in Yerevan that load fast, work on every phone and make it easy to call, book or buy.",
    "features": [
      "Custom UI/UX, no templates",
      "Responsive, mobile-first layouts",
      "SEO-friendly structure and speed",
      "Ongoing support and maintenance"
    ],
    "primary": {
      "label": "Start Your Project",
      "href": "/#contactus"
    },
    "secondary": {
      "label": "See How It Works",
      "href": "#how-it-works"
    },
    "image": "/assets/websitedesign.jpg",
    "imageAlt": "Website and mobile app design shown on a laptop and phone",
    "accent": "#4ade80"
  },
  intro: {
    "eyebrow": "Overview",
    "heading": "Built around what your customers need to do",
    "paragraphs": [
      "Most customers visit your site on a phone, decide in seconds and leave if it is slow or confusing. We start with what they need to do, such as book, order or call, and design the shortest path to it.",
      "We build for restaurants and cafés, real-estate agencies, online shops, clinics, event organizers and startups in Yerevan. We also work with international and diaspora clients, and with Persian-speaking businesses in Armenia, in English, Armenian or Persian.",
      "More than a website: when your business needs it, we connect it to a warehouse and CRM system, or to AI and n8n automation, so repetitive work runs itself. Our photographers and marketers sit in the same studio, so visuals and strategy are ready when the site is."
    ]
  },
  included: {
    "eyebrow": "What's included",
    "heading": "Everything from first sketch to launch",
    "items": [
      {
        "title": "Website design and development",
        "text": "Custom, responsive websites with a clean structure that search engines can read."
      },
      {
        "title": "Mobile app design and development",
        "text": "iOS and Android apps that follow the same brand system as your website."
      },
      {
        "title": "Custom business systems",
        "text": "Warehouse and CRM systems that connect stock, orders and customers in one workflow."
      },
      {
        "title": "AI and n8n automation",
        "text": "Automations that answer routine questions from your own data, such as stock levels in Slack."
      },
      {
        "title": "Branding and visual identity",
        "text": "Logo, colour and type choices that carry across every screen."
      },
      {
        "title": "Support and maintenance",
        "text": "Updates, fixes and improvements after launch."
      }
    ]
  },
  process: {
    "eyebrow": "How we work",
    "heading": "A clear process, step by step",
    "steps": [
      {
        "title": "Discover",
        "text": "We learn your business, your customers and what the project must achieve."
      },
      {
        "title": "Design",
        "text": "We design the key screens and agree the look and flow with you."
      },
      {
        "title": "Build",
        "text": "We develop the site or app, test it on real devices and connect any systems."
      },
      {
        "title": "Launch and support",
        "text": "We publish, check everything works and stay available for changes."
      }
    ]
  },
  portfolio: null,
  // TODO(owner): packages / prices [PRICE]. Leave null until supplied; the section will not render.
  pricing: null,
  faq: {
    "eyebrow": "FAQ",
    "heading": "Website and app design questions",
    "items": [
      {
        "q": "What do you build?",
        "a": "Business websites, online shops, booking sites and iOS and Android apps, plus custom systems such as warehouse and CRM tools."
      },
      {
        "q": "Do you use templates?",
        "a": "No. Every design is custom, built around your brand and your customers."
      },
      {
        "q": "Will my website show up on Google?",
        "a": "We build with SEO-friendly structure and speed from the start. Rankings depend on many factors, so we do not promise positions, but we give you the right foundation."
      },
      {
        "q": "Can you add automation or AI to what I already have?",
        "a": "Yes. We can connect your site or tools to n8n workflows and AI steps, for example to answer stock or booking questions from your own data."
      },
      {
        "q": "Do you work with businesses outside Yerevan?",
        "a": "Yes. We are based in Yerevan and work with clients across Armenia and remotely with international teams, in English, Armenian or Persian."
      },
      {
        "q": "How long does a project take and what does it cost?",
        "a": "Both depend on the scope. After a short conversation we agree a plan, timeline and quote with you before any work starts."
      }
    ]
  },
  finalCta: {
    "heading": "Ready to start your project?",
    "text": "Tell us about your business and what you need. We will reply with next steps and a quote.",
    "button": {
      "label": "Start Your Project",
      "href": "/#contactus"
    }
  },
  related: [RELATED.marketing, RELATED.photography, RELATED.product],
};
