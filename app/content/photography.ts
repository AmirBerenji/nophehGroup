import type { ServicePageContent } from "./types";
import { RELATED } from "./related";

// COPY v2 (conversion rewrite). Edit strings here only, no JSX changes needed.
// TODO(owner): prices/packages [PRICE], delivery times [DELIVERY TIME], testimonials [TESTIMONIAL] and client results [RESULT] are not supplied, so those sections stay null and never render. Do not type placeholders into rendered text.
export const PHOTOGRAPHY: ServicePageContent = {
  path: "/photography",
  seo: {
    "title": "Brand Photography in Yerevan | Nofeh Code Studio",
    "description": "Brand, product, food, real estate and event photography in Yerevan. Professional images that build trust and help you sell. Book your shoot today.",
    "image": "/og-image.jpg"
  },
  schema: {
    "serviceType": "Brand photography",
    "name": "Brand Photography in Yerevan",
    "description": "Brand, product, real estate, interior, food and event photography, plus videography, for businesses in Yerevan, Armenia."
  },
  hero: {
    "eyebrow": "Brand Photography",
    "h1": "Brand Photography in Yerevan",
    "accentWords": 2,
    "subtitle": "Photos that make people trust you before they call",
    "description": "Nofeh Code Studio is a brand photography studio in Yerevan, Armenia. We photograph brands, products, food, properties and events, so your images look professional and are ready to use. Shoots take place in our studio or on location, and editing and retouching are included in every project.",
    "features": [
      "Brand, product and food photography",
      "Real estate and interior shoots",
      "Event coverage",
      "Editing included, fast turnaround"
    ],
    "primary": {
      "label": "Book a Shoot",
      "href": "/#contactus"
    },
    "secondary": {
      "label": "View Categories",
      "href": "#categories"
    },
    "image": "/assets/brandphotography.jpg",
    "imageAlt": "Brand photography shoot in a Yerevan studio",
    "accent": "#209EBB"
  },
  intro: {
    "eyebrow": "Overview",
    "heading": "Why does photography matter for your business?",
    "paragraphs": [
      "Customers judge your business by how it looks. Restaurants, real-estate agencies, shops, clinics and startups in Yerevan come to us because their photos should match the quality of what they sell.",
      "Every shoot starts with a simple question: where will these images appear? A website, a menu, a listing, a catalogue or social media each need different shots. We plan for that, then edit the results so they work together.",
      "Because we are also a web, app and marketing studio, your photos go straight into a site or campaign that makes them work. You do not need to coordinate separate agencies."
    ]
  },
  included: {
    "eyebrow": "What we shoot",
    "heading": "Which photography services do we offer?",
    "items": [
      {
        "title": "Brand and lifestyle photography",
        "text": "Portraits, team and workplace images that show who you are, for your website, profiles and print."
      },
      {
        "title": "Product photography",
        "text": "Clean, consistent images that help shops, marketplaces and catalogues sell."
      },
      {
        "title": "Real estate and interior photography",
        "text": "Bright, accurate photos of apartments, houses, hotels and interiors that win more enquiries."
      },
      {
        "title": "Event photography",
        "text": "Candid coverage of festivals, exhibitions, conferences and ceremonies."
      },
      {
        "title": "Food photography",
        "text": "Images of dishes and drinks for menus, delivery apps and social channels."
      },
      {
        "title": "Videography",
        "text": "Short video to sit beside your photos, for social media and your website."
      }
    ]
  },
  process: {
    "eyebrow": "How we work",
    "heading": "How does a shoot work, from brief to final images?",
    "steps": [
      {
        "title": "Brief",
        "text": "We agree what you need, where the images will be used and the shot list."
      },
      {
        "title": "Shoot",
        "text": "We photograph in the studio or on location in Yerevan."
      },
      {
        "title": "Edit",
        "text": "We select the strongest images and retouch them."
      },
      {
        "title": "Deliver",
        "text": "You receive final files, ready for web and print."
      }
    ]
  },
  portfolio: {
    "eyebrow": "Explore our work",
    "heading": "Photography for every business"
  },
  // TODO(owner): packages / prices [PRICE]. Leave null until supplied; the section will not render.
  pricing: null,
  faq: {
    "eyebrow": "FAQ",
    "heading": "Photography questions",
    "items": [
        {
          "q": "What types of photography do you offer?",
          "a": "Brand, product, food, real estate and interior, and event photography, plus short videography."
        },
        {
          "q": "How much does a photo shoot cost in Yerevan?",
          "a": "Product photography starts at 24,900 AMD for 5 products and 10 edited photos; larger packages are on our pricing page. For other shoots the price depends on the type of shoot, the number of images, the location and how much retouching is needed. Send us a short description and we will reply with a written quote before you commit.",
          "link": { "text": "pricing page", "href": "/pricing" }
        },
        {
          "q": "How long until I receive the photos?",
          "a": "It depends on the size of the shoot and the editing needed. We agree the delivery date with you when you book."
        },
        {
          "q": "Do you retouch the photos?",
          "a": "Yes. Editing and retouching are included in every shoot."
        },
        {
          "q": "Where do you shoot?",
          "a": "In our Yerevan studio or on location in Yerevan and across Armenia."
        },
        {
          "q": "Can you work with us in English, Armenian or Persian?",
          "a": "Yes. Our team works in English, Armenian and Persian."
        },
        {
          "q": "How do I book a shoot?",
          "a": "Send us a message with what you need to photograph and when. We will reply with next steps and a quote."
        }
    ]
  },
  finalCta: {
    "heading": "Want photography that sells for you?",
    "text": "Tell us what you need to photograph and where the images will appear. We will plan the shoot with you.",
    "button": {
      "label": "Book a Shoot",
      "href": "/#contactus"
    }
  },
  related: [RELATED.product, RELATED.property, RELATED.event, RELATED.webdesign],
};
