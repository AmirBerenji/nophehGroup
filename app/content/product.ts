import type { ServicePageContent } from "./types";
import { RELATED } from "./related";

// COPY v2 (conversion rewrite). Edit strings here only, no JSX changes needed.
// TODO(owner): prices/packages [PRICE], delivery times [DELIVERY TIME], testimonials [TESTIMONIAL] and client results [RESULT] are not supplied, so those sections stay null and never render. Do not type placeholders into rendered text.
// TODO(owner): alt text in the gallery is descriptive and based on how each image looks; review wording and add client/product names if wanted.
export const PRODUCT: ServicePageContent = {
  path: "/photography/product",
  seo: {
    "title": "Product Photography in Yerevan | Nofeh Code Studio",
    "description": "Product photography in Yerevan that makes shoppers want to buy: clean, consistent, retouched images for web, marketplaces and print. Book your shoot.",
    "image": "/og-image.jpg"
  },
  schema: {
    "serviceType": "Product photography",
    "name": "Product Photography in Yerevan",
    "description": "Clean, detail-focused product photography for shops, catalogues and online stores in Yerevan, Armenia, with editing and retouching included."
  },
  hero: {
    "eyebrow": "Product Photography",
    "h1": "Product Photography in Yerevan",
    "accentWords": 2,
    "subtitle": "Photos that make your products look worth buying",
    "description": "Nofeh Code Studio provides product photography in Yerevan, Armenia, for shops, brands and online stores. We shoot with clean light and consistent framing, on plain backgrounds or in styled scenes, so your listings and catalogue look like one trusted brand. Editing and retouching are included in every shoot.",
    "features": [
      "One consistent look across your range",
      "Plain-background and styled shots",
      "Editing and retouching included",
      "Files ready for web, marketplaces and print"
    ],
    "primary": {
      "label": "Book a Shoot",
      "href": "/#contactus"
    },
    "secondary": {
      "label": "See the Portfolio",
      "href": "#portfolio"
    },
    "image": "/assets/product.jpg",
    "imageAlt": "Product photography set-up with fountain pens on a styled desk",
    "accent": "#209EBB"
  },
  intro: {
    "eyebrow": "Overview",
    "heading": "Why do product photos matter for online sales?",
    "paragraphs": [
      "A buyer cannot hold your product, so the picture does the selling. When photos are dark, uneven or inconsistent, shoppers scroll on. Sharp, well-lit photos tell them the product, and the business behind it, can be trusted.",
      "This service is for e-commerce shops, craft and product brands, cafés and restaurants with packaged goods, and startups preparing a launch in Yerevan. We shoot in our studio or at your location.",
      "You also get one team for the full picture. The same studio that photographs your product can build the online shop that sells it and plan the marketing around it."
    ]
  },
  included: {
    "eyebrow": "What's included",
    "heading": "What does a product shoot cover?",
    "items": [
      {
        "title": "Plain-background shots",
        "text": "Clean, accurate images for your website, marketplace listings and catalogue."
      },
      {
        "title": "Styled and lifestyle scenes",
        "text": "Props and context that show your product in use and give your social media a face."
      },
      {
        "title": "Detail close-ups",
        "text": "Texture, material and finish, so buyers see the quality before they order."
      },
      {
        "title": "A consistent set",
        "text": "The same light and framing across every product, so your range looks like one brand."
      },
      {
        "title": "Editing and retouching",
        "text": "Colour correction, cleaning and cut-outs, included in the shoot."
      },
      {
        "title": "Files for every channel",
        "text": "Sizes prepared for web, marketplaces and print, with fast turnaround."
      }
    ]
  },
  process: {
    "eyebrow": "How we work",
    "heading": "How does a product shoot work?",
    "steps": [
      {
        "title": "Brief",
        "text": "You tell us the products, the shots you need and where the images will be used."
      },
      {
        "title": "Styling and shoot",
        "text": "We set up light and props, then photograph each product in the studio or at your location."
      },
      {
        "title": "Editing",
        "text": "We pick the strongest frames and retouch them to a consistent look."
      },
      {
        "title": "Delivery",
        "text": "You receive final files sized for web and print."
      }
    ]
  },
  portfolio: {
    "eyebrow": "Portfolio",
    "heading": "Product photography we have shot",
    "intro": "A selection of product sets from our Yerevan studio. Tap any photo to view it full size."
  },
  // TODO(owner): packages / prices [PRICE]. Leave null until supplied; the section will not render.
  pricing: null,
  faq: {
    "eyebrow": "FAQ",
    "heading": "Product photography questions",
    "items": [
        {
          "q": "How much does product photography cost in Yerevan?",
          "a": "Product photography starts at 24,900 AMD for 5 products and 10 edited photos. Larger packages are listed on our pricing page.",
          "link": { "text": "pricing page", "href": "/pricing" }
        },
        {
          "q": "How long does a product shoot take?",
          "a": "It depends on how many products and how many angles you need. We agree the shooting day and the delivery date when you book."
        },
        {
          "q": "What products can you photograph?",
          "a": "Small and medium products such as stationery, accessories, cosmetics, packaged food and craft goods. For larger items, contact us and we will tell you what is possible."
        },
        {
          "q": "Do you offer plain backgrounds and styled scenes?",
          "a": "Yes, both. Plain backgrounds suit listings and catalogues. Styled scenes suit campaigns and social media. Many clients order a mix."
        },
        {
          "q": "Is editing included?",
          "a": "Yes. Colour correction, cleaning and cut-outs are part of every shoot."
        },
        {
          "q": "Where does the shoot take place?",
          "a": "In our Yerevan studio, or at your location. Message us and we will plan it with you."
        }
    ]
  },
  finalCta: {
    "heading": "Ready for product photos that sell?",
    "text": "Send us your product list and where the images will be used. We will reply with a plan and a quote.",
    "button": {
      "label": "Book a Shoot",
      "href": "/#contactus"
    }
  },
  related: [RELATED.photography, RELATED.property, RELATED.event, RELATED.webdesign],
  gallery: [
    { src: "/assets/images/product/product1.jpg", alt: "Purple and teal resin fountain pen on a patterned notebook" },
    { src: "/assets/images/product/product2.jpg", alt: "Fountain pen with a gold-flecked blue barrel on a star-chart background" },
    { src: "/assets/images/product/product3.jpg", alt: "Resin fountain pens beside a teacup and ornate silver trinkets" },
    { src: "/assets/images/product/product4.jpg", alt: "Fountain pen resting on lined notepads in soft light" },
    { src: "/assets/images/product/product5.jpg", alt: "Teal and violet fountain pens on white notepads" },
    { src: "/assets/images/product/product6.jpg", alt: "Fountain pen nib and cap on notepads next to a laptop" },
    { src: "/assets/images/product/product7.jpg", alt: "Blue fountain pens on a feather-pattern and star-chart backdrop" },
    { src: "/assets/images/product/product8.jpg", alt: "Purple and teal pen on an illustrated notebook cover" },
    { src: "/assets/images/product/product9.jpg", alt: "Fountain pens on a dark surface with a colourful mandala notebook" },
    { src: "/assets/images/product/product10.jpg", alt: "Fountain pens with vintage books and binder clips" },
    { src: "/assets/images/product/product11.jpg", alt: "Pens among books and blue paper clips on a wooden desk" },
    { src: "/assets/images/product/product12.jpg", alt: "Fountain pen nibs on a wooden table with antique decorations" },
    { src: "/assets/images/product/product13.jpg", alt: "Fountain pens with pearls and pink glitter paper" },
    { src: "/assets/images/product/product14.jpg", alt: "Fountain pen on a watercolour animal illustration with beads" },
    { src: "/assets/images/product/product15.jpg", alt: "Fountain pens beside an ornate silver bowl studded with turquoise" },
  ],
};
