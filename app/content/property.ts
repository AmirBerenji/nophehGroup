import type { ServicePageContent } from "./types";
import { RELATED } from "./related";

// COPY v2 (conversion rewrite). Edit strings here only, no JSX changes needed.
// TODO(owner): prices/packages [PRICE], delivery times [DELIVERY TIME], testimonials [TESTIMONIAL] and client results [RESULT] are not supplied, so those sections stay null and never render. Do not type placeholders into rendered text.
// TODO(owner): alt text in the gallery is descriptive and based on how each image looks; review wording.
export const PROPERTY: ServicePageContent = {
  path: "/photography/property",
  seo: {
    "title": "Real Estate Photography in Yerevan | Nofeh Code Studio",
    "description": "Real estate and interior photography in Yerevan: bright, accurate photos that get more clicks on listings, rentals and portfolios. Book your shoot today.",
    "image": "/og-image.jpg"
  },
  schema: {
    "serviceType": "Real estate and interior photography",
    "name": "Real Estate & Interior Photography in Yerevan",
    "description": "Real estate, apartment and interior photography for listings, rentals and design portfolios in Yerevan, Armenia, with editing included."
  },
  hero: {
    "eyebrow": "Real Estate & Interior",
    "h1": "Real Estate & Interior Photography in Yerevan",
    "accentWords": 2,
    "subtitle": "Photos that fill your listing with enquiries",
    "description": "Nofeh Code Studio provides real estate and interior photography in Yerevan, Armenia, for agents, owners, rental hosts, hotels and designers. We shoot with even light and true colour, so listings stand out and spaces look as good as they really are. Editing is included in every shoot.",
    "features": [
      "Even light, true colour, straight lines",
      "Apartments, houses, hotels and offices",
      "Exteriors, balconies and city views",
      "Editing included, fast turnaround"
    ],
    "primary": {
      "label": "Book a Shoot",
      "href": "/#contactus"
    },
    "secondary": {
      "label": "See the Portfolio",
      "href": "#portfolio"
    },
    "image": "/assets/property.jpg",
    "imageAlt": "Bright modern apartment interior photographed in Yerevan",
    "accent": "#209EBB"
  },
  intro: {
    "eyebrow": "Overview",
    "heading": "Why do real estate photos matter?",
    "paragraphs": [
      "People scroll listings fast. The property with clear, bright photos gets the click, and the enquiry. Weak photos make a viewer assume the space is small, dark or neglected.",
      "We work with real-estate agencies, owners, Airbnb and short-term rental hosts, hotels and interior designers in Yerevan. Each shoot is planned around where the photos will appear: a listing site, a rental platform or a design portfolio.",
      "Need the full launch? The same studio can build a website for your agency or hotel and plan the marketing that brings guests and buyers to it."
    ]
  },
  included: {
    "eyebrow": "What's included",
    "heading": "What does a property shoot cover?",
    "items": [
      {
        "title": "Room-by-room coverage",
        "text": "Every key space photographed with wide, level frames that show real size and layout."
      },
      {
        "title": "Detail and design shots",
        "text": "Close views of finishes, furniture and features that make the space special."
      },
      {
        "title": "Exteriors, balconies and views",
        "text": "Outdoor frames and city views where they help the listing."
      },
      {
        "title": "Light and colour correction",
        "text": "Even exposure and natural colour, so rooms look as they do in person."
      },
      {
        "title": "Editing included",
        "text": "Selection, straightening and retouching are part of the shoot."
      },
      {
        "title": "Files for every platform",
        "text": "Sizes ready for listing sites, rental platforms, your website and print."
      }
    ]
  },
  process: {
    "eyebrow": "How we work",
    "heading": "How do you get listing-ready photos?",
    "steps": [
      {
        "title": "Brief",
        "text": "You tell us the property type, the rooms and where the photos will be used."
      },
      {
        "title": "Prepare",
        "text": "We share a short checklist so tidy, staged rooms photograph at their best."
      },
      {
        "title": "Shoot",
        "text": "We photograph the property on the agreed day, inside and out."
      },
      {
        "title": "Edit and deliver",
        "text": "We retouch the best frames and send final files."
      }
    ]
  },
  portfolio: {
    "eyebrow": "Portfolio",
    "heading": "Real estate and interior photography we have shot",
    "intro": "Apartments, houses and interiors photographed in Yerevan. Tap any photo to view it full size."
  },
  // TODO(owner): packages / prices [PRICE]. Leave null until supplied; the section will not render.
  pricing: null,
  faq: {
    "eyebrow": "FAQ",
    "heading": "Real estate photography questions",
    "items": [
        {
          "q": "How much does a real estate photo shoot cost in Yerevan?",
          "a": "The price depends on the size of the property and the number of spaces. Message us with the details and we will send a written quote."
        },
        {
          "q": "How long until I receive the photos?",
          "a": "It depends on the size of the property and the editing needed. We agree the delivery date with you when you book."
        },
        {
          "q": "Who is property photography for?",
          "a": "Agents, owners, Airbnb and rental hosts, hotels and interior designers who need clear photos for listings, bookings and portfolios."
        },
        {
          "q": "Do I need to prepare the property?",
          "a": "Tidy, staged rooms photograph best. We share a short checklist when we agree the shoot."
        },
        {
          "q": "Do you photograph exteriors and views as well?",
          "a": "Yes. We include exteriors, balconies and city views where they help the listing."
        },
        {
          "q": "Do you also photograph interiors for designers?",
          "a": "Yes. We shoot finished interiors for design portfolios and social media, with attention to detail and composition."
        }
    ]
  },
  finalCta: {
    "heading": "Have a property to photograph?",
    "text": "Tell us about the space and where the photos will appear. We will plan the shoot with you.",
    "button": {
      "label": "Book a Shoot",
      "href": "/#contactus"
    }
  },
  related: [RELATED.photography, RELATED.product, RELATED.event, RELATED.webdesign],
  gallery: [
    { src: "/assets/images/property/property1.jpg", alt: "Bedroom with a floral accent wall and cream bedding" },
    { src: "/assets/images/property/property2.jpg", alt: "Modern apartment living room and kitchen details" },
    { src: "/assets/images/property/property3.jpg", alt: "Apartment interior with dining area, bedroom and bathroom" },
    { src: "/assets/images/property/property4.jpg", alt: "Dining area and bedroom with decorative plants" },
    { src: "/assets/images/property/property5.jpg", alt: "Living room with a wall-mounted TV and dark furniture" },
    { src: "/assets/images/property/property6.jpg", alt: "Living room with leaf-pattern art and a grey sofa" },
    { src: "/assets/images/property/property7.jpg", alt: "Kitchen and living area with wooden slat details" },
    { src: "/assets/images/property/property8.jpg", alt: "Bright bedroom with cream walls and long curtains" },
    { src: "/assets/images/property/property9.jpg", alt: "Bedroom detail with TV wall and white tulips" },
    { src: "/assets/images/property/property10.jpg", alt: "Bedroom with decorative gold wall art" },
    { src: "/assets/images/property/property11.jpg", alt: "Lounge chairs and metal wall decor beside a bedroom" },
    { src: "/assets/images/property/property12.jpg", alt: "Modern apartment living room and open kitchen" },
    { src: "/assets/images/property/property13.jpg", alt: "White kitchen next to a living room with TV" },
    { src: "/assets/images/property/property14.jpg", alt: "Bedroom details with botanical wallpaper" },
    { src: "/assets/images/property/property15.jpg", alt: "Dining table by garden windows with terrace seating" },
    { src: "/assets/images/property/property16.jpg", alt: "Vintage lounge with green velvet seating and floral wallpaper" },
    { src: "/assets/images/property/property17.jpg", alt: "Retro living room with leather armchairs and a guitar" },
    { src: "/assets/images/property/property18.jpg", alt: "Carved wooden door and blue curtains in a study" },
    { src: "/assets/images/property/property19.jpg", alt: "Blue kitchen with tiled backsplash" },
    { src: "/assets/images/property/property20.jpg", alt: "Staircase and piano in a classic interior" },
    { src: "/assets/images/property/property21.jpg", alt: "Hallway and living room with a bookshelf and coat stand" },
    { src: "/assets/images/property/property22.jpg", alt: "White giraffe sculpture and street views near the property" },
    { src: "/assets/images/property/property23.jpg", alt: "Apartment balcony view with a small desk and lamp" },
    { src: "/assets/images/property/property24.jpg", alt: "Bedroom with orange accent cushions" },
    { src: "/assets/images/property/property25.jpg", alt: "Light-wood kitchen and dining area" },
    { src: "/assets/images/property/property26.jpg", alt: "City view from an apartment window beside a dining table" },
    { src: "/assets/images/property/property27.jpg", alt: "Apartment decor details with an orange and a city view" },
    { src: "/assets/images/property/property28.jpg", alt: "Bathroom amenities and folded towels" },
    { src: "/assets/images/property/property29.jpg", alt: "Kitchen with open shelves and built-in appliances" },
    { src: "/assets/images/property/property30.jpg", alt: "Balcony seating with a view over the city" },
    { src: "/assets/images/property/property31.jpg", alt: "Glass bottle and orange on a living room table" },
    { src: "/assets/images/property/property32.jpg", alt: "Bedroom with stacked pillows and decor" },
    { src: "/assets/images/property/property33.jpg", alt: "Bathroom toiletries and a reed diffuser" },
    { src: "/assets/images/property/property34.jpg", alt: "Kitchen utensils and modern wall art" },
    { src: "/assets/images/property/property35.jpg", alt: "Balcony and city skyline view from an apartment" },
    { src: "/assets/images/property/property36.jpg", alt: "Living room with a glass bottle and grey sofa" },
    { src: "/assets/images/property/property37.jpg", alt: "Bedroom with yellow accent pillows" },
    { src: "/assets/images/property/property38.jpg", alt: "TV wall and city view in a living room" },
    { src: "/assets/images/property/property39.jpg", alt: "Bathroom toiletries and laundry area" },
    { src: "/assets/images/property/property40.jpg", alt: "Building facade and shopfront exterior" },
    { src: "/assets/images/property/property41.jpg", alt: "White kitchen with small appliances" },
    { src: "/assets/images/property/property42.jpg", alt: "Apartment building exterior beside a playground" },
    { src: "/assets/images/property/property43.jpg", alt: "Bedroom with a bamboo plant and white headboard" },
    { src: "/assets/images/property/property44.jpg", alt: "Apartment with balcony door and bedroom" },
    { src: "/assets/images/property/property45.jpg", alt: "Minimalist bedroom with white bedding" },
  ],
};
