import type { ServicePageContent } from "./types";
import { RELATED } from "./related";

// COPY v2 (conversion rewrite). Edit strings here only, no JSX changes needed.
// TODO(owner): prices/packages [PRICE], delivery times [DELIVERY TIME], testimonials [TESTIMONIAL] and client results [RESULT] are not supplied, so those sections stay null and never render. Do not type placeholders into rendered text.
// TODO(owner): the filter `category` values (Conference / Workshop / Seminar) were carried over from the old page and do not match what the photos show (festival, exhibition, memorial, film festival). Review them.
// TODO(owner): alt text in the gallery is descriptive and based on how each image looks; review wording.
export const EVENT: ServicePageContent = {
  path: "/photography/event",
  seo: {
    "title": "Event Photography in Yerevan | Nofeh Code Studio",
    "description": "Event photography in Yerevan: candid coverage of festivals, exhibitions, conferences and ceremonies that you can share and promote. Book your event today.",
    "image": "/og-image.jpg"
  },
  schema: {
    "serviceType": "Event photography",
    "name": "Event Photography in Yerevan",
    "description": "Candid event photography for festivals, exhibitions, conferences and ceremonies in Yerevan, Armenia, with editing included."
  },
  hero: {
    "eyebrow": "Event Photography",
    "h1": "Event Photography in Yerevan",
    "accentWords": 2,
    "subtitle": "Your event, captured as it happened",
    "description": "Nofeh Code Studio provides event photography in Yerevan, Armenia, covering festivals, exhibitions, conferences and ceremonies. We combine a planned shot list with candid coverage and deliver edited images, ready to share and promote. We work quietly, so guests stay relaxed and the photos stay natural.",
    "features": [
      "Candid, unobtrusive coverage",
      "Key moments, crowd and details",
      "Editing included, fast turnaround",
      "Gallery ready for sharing and press"
    ],
    "primary": {
      "label": "Book Your Event",
      "href": "/#contactus"
    },
    "secondary": {
      "label": "See the Portfolio",
      "href": "#portfolio"
    },
    "image": "/assets/events.jpg",
    "imageAlt": "Event photography at a public cultural gathering in Yerevan",
    "accent": "#209EBB"
  },
  intro: {
    "eyebrow": "Overview",
    "heading": "Why do event photos matter?",
    "paragraphs": [
      "Good event photos do more than record the day. They show sponsors and partners what they paid for, give the press something to publish, and make people want to come next time.",
      "We work with event organizers, cultural venues, companies and families in Yerevan. We stay out of the way, follow the programme and catch the moments that tell the story: speakers, crowds, details and reactions.",
      "Need your event to be seen? The same studio can design the event website and plan the promotion around it."
    ]
  },
  included: {
    "eyebrow": "What's included",
    "heading": "What does event coverage include?",
    "items": [
      {
        "title": "Planned shot list",
        "text": "We agree the programme, the key people and the moments that matter before the day."
      },
      {
        "title": "Candid coverage",
        "text": "Natural photos of speakers, guests and atmosphere, without interrupting the event."
      },
      {
        "title": "Details and branding",
        "text": "Venue, decor, signage and sponsor visibility, so partners see their presence."
      },
      {
        "title": "Editing included",
        "text": "We select and edit the best images for a consistent look."
      },
      {
        "title": "Fast turnaround",
        "text": "Delivery planned around your needs, so you can share while the event is fresh."
      },
      {
        "title": "Gallery for sharing and press",
        "text": "Final images prepared for social media, press and your website."
      }
    ]
  },
  process: {
    "eyebrow": "How we work",
    "heading": "How does event photography work, from booking to gallery?",
    "steps": [
      {
        "title": "Brief",
        "text": "You share the date, venue, programme and what the photos are for."
      },
      {
        "title": "Plan",
        "text": "We agree the shot list and arrival time."
      },
      {
        "title": "Cover",
        "text": "We photograph the event from setup to the final guests."
      },
      {
        "title": "Edit and deliver",
        "text": "We edit and deliver your gallery."
      }
    ]
  },
  portfolio: {
    "eyebrow": "Portfolio",
    "heading": "Events we have photographed",
    "intro": "Festivals, exhibitions and ceremonies from Yerevan. Tap any photo to view it full size."
  },
  // TODO(owner): packages / prices [PRICE]. Leave null until supplied; the section will not render.
  pricing: null,
  faq: {
    "eyebrow": "FAQ",
    "heading": "Event photography questions",
    "items": [
        {
          "q": "How much does event photography cost in Yerevan?",
          "a": "The price depends on the length of the event and the coverage you need. Send us the date, place and programme and we will send a written quote."
        },
        {
          "q": "When do we receive the photos?",
          "a": "Turnaround depends on the size of the event. We agree the delivery plan with you when you book."
        },
        {
          "q": "What events do you photograph?",
          "a": "Festivals, exhibitions, conferences, ceremonies and company events in Yerevan and across Armenia."
        },
        {
          "q": "Will the photographer disturb the event?",
          "a": "No. We work quietly and follow the programme so guests stay relaxed and the photos stay natural."
        },
        {
          "q": "Can you cover events outside Yerevan?",
          "a": "Yes. Contact us with the location and date and we will plan it."
        },
        {
          "q": "Are the photos edited?",
          "a": "Yes. Editing is included, and you receive images ready to share and publish."
        }
    ]
  },
  finalCta: {
    "heading": "Planning an event?",
    "text": "Send us the date, venue and what you need. We will confirm availability and next steps.",
    "button": {
      "label": "Book Your Event",
      "href": "/#contactus"
    }
  },
  related: [RELATED.photography, RELATED.product, RELATED.property, RELATED.marketing],
  gallery: [
    { src: "/assets/images/event/event1.jpg", alt: "Crowd at a cultural festival with performers in traditional Armenian costume", category: "Conference" },
    { src: "/assets/images/event/event2.jpg", alt: "Outdoor public gathering with people holding signs and dogs", category: "Workshop" },
    { src: "/assets/images/event/event3.jpg", alt: "Audience seated outdoors at a public event with dogs", category: "Conference" },
    { src: "/assets/images/event/event4.jpg", alt: "Visitors viewing framed photographs at a gallery exhibition", category: "Seminar" },
    { src: "/assets/images/event/event5.jpg", alt: "Performers in traditional costume among ancient stone arches", category: "Workshop" },
    { src: "/assets/images/event/event7.jpg", alt: "Visitors laying flowers at a memorial ceremony", category: "Conference" },
    { src: "/assets/images/event/event8.jpg", alt: "Guests posing at a film festival photocall backdrop", category: "Seminar" },
  ],
};
