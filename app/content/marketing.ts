import type { ServicePageContent } from "./types";
import { RELATED } from "./related";

// COPY v2 (conversion rewrite). Edit strings here only, no JSX changes needed.
// TODO(owner): prices/packages [PRICE], delivery times [DELIVERY TIME], testimonials [TESTIMONIAL] and client results [RESULT] are not supplied, so those sections stay null and never render. Do not type placeholders into rendered text.
export const MARKETING: ServicePageContent = {
  path: "/marketing",
  seo: {
    "title": "Marketing Strategy in Yerevan | Nofeh Code Studio",
    "description": "Marketing strategy consulting in Yerevan: audience research, positioning and channel plans that replace guesswork with a clear plan. Book a consultation.",
    "image": "/og-image.jpg"
  },
  schema: {
    "serviceType": "Marketing strategy consulting",
    "name": "Marketing Strategy Consulting in Yerevan",
    "description": "Marketing strategy and media consultation for businesses in Yerevan, Armenia: audience research, brand positioning, campaign strategy and ongoing optimisation."
  },
  hero: {
    "eyebrow": "Marketing Strategy",
    "h1": "Marketing Strategy Consulting in Yerevan",
    "accentWords": 2,
    "subtitle": "Stop posting and hoping. Start with a plan.",
    "description": "Nofeh Code Studio offers marketing strategy consulting for businesses in Yerevan, Armenia. We research your audience and competitors, sharpen your positioning and plan each channel, so every post, photo and campaign has a purpose. You leave with a clear, prioritised plan, and our studio can produce the content too.",
    "features": [
      "Audience and competitor research",
      "Brand positioning that stands out",
      "Channel-by-channel strategy",
      "Ongoing optimization"
    ],
    "primary": {
      "label": "Book a Consultation",
      "href": "/#contactus"
    },
    "secondary": {
      "label": "See What We Offer",
      "href": "#what-we-offer"
    },
    "image": "/assets/marketing.jpg",
    "imageAlt": "Marketing strategy consultation with notes, charts and a laptop",
    "accent": "#fc8500"
  },
  intro: {
    "eyebrow": "Overview",
    "heading": "What does marketing strategy consulting involve?",
    "paragraphs": [
      "Marketing strategy consulting finds who you want to reach and why they should choose you, then plans where and how to reach them. We do this for businesses in Yerevan and across Armenia.",
      "This is for restaurants and cafés, real-estate agencies, product brands, event organizers, clinics and startups that have tried posting and want a clearer direction.",
      "We are not only advisers. The same studio can shoot the photos, design the website and build the automation your plan needs. You work with one team that already knows your strategy."
    ]
  },
  included: {
    "eyebrow": "What we offer",
    "heading": "What does the consultation include?",
    "items": [
      {
        "title": "Audience and competitor research",
        "text": "We find out who your customers are, what makes them act and what competitors do well."
      },
      {
        "title": "Brand positioning",
        "text": "A clear, consistent message that sets you apart."
      },
      {
        "title": "Channel-by-channel campaign strategy",
        "text": "A plan for each channel that matters, with priorities you can act on."
      },
      {
        "title": "Ongoing optimization",
        "text": "We review results with you and refine the plan as they come in."
      },
      {
        "title": "Media consultation and branding",
        "text": "Advice on content, visuals and identity so your message looks as strong as it reads."
      },
      {
        "title": "Videography",
        "text": "Short video made by our team to carry the campaign on social media and your site."
      }
    ]
  },
  process: {
    "eyebrow": "How we work",
    "heading": "How do we get from the first call to a plan?",
    "steps": [
      {
        "title": "Intro call",
        "text": "We learn about your business, goals and current marketing."
      },
      {
        "title": "Research",
        "text": "We study your audience, competitors and channels."
      },
      {
        "title": "Strategy",
        "text": "We present your positioning and channel plan."
      },
      {
        "title": "Review",
        "text": "We check results with you and adjust the plan."
      }
    ]
  },
  portfolio: null,
  // TODO(owner): packages / prices [PRICE]. Leave null until supplied; the section will not render.
  pricing: null,
  faq: {
    "eyebrow": "FAQ",
    "heading": "Marketing consultation questions",
    "items": [
        {
          "q": "What does a marketing consultation cover?",
          "a": "We review your audience, positioning and channels, then agree a plan with priorities you can act on."
        },
        {
          "q": "How much does marketing strategy consulting cost?",
          "a": "The price depends on the size of your business, how many channels you use and how deep the research needs to go. Book a consultation and we will tell you what we would do first and what it would cost, in writing."
        },
        {
          "q": "How long does it take to get a marketing plan?",
          "a": "It depends on how much research your market needs and how quickly we get your answers and data. We agree the timeline with you before work starts."
        },
        {
          "q": "Do you also create the content and campaigns?",
          "a": "We can. Our team also does photography, video, websites and branding, so strategy and material can come from one studio."
        },
        {
          "q": "Who is it for?",
          "a": "Small and medium businesses, shops, studios and personal brands in Yerevan and across Armenia, as well as Persian-speaking and international clients."
        },
        {
          "q": "Can you guarantee results?",
          "a": "No honest marketer can. We give you a clear plan based on research, track what happens and adjust it with you."
        }
    ]
  },
  finalCta: {
    "heading": "Plan your next campaign with us",
    "text": "Book a consultation and we will tell you what we would do first.",
    "button": {
      "label": "Book a Consultation",
      "href": "/#contactus"
    }
  },
  related: [RELATED.webdesign, RELATED.photography, RELATED.product],
};
