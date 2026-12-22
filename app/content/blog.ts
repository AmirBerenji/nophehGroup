/**
 * Blog posts as data. Rules for this file:
 * - No invented prices, statistics, client results or quotes. Where a price depends on the job, say what it depends on.
 * - Every post links to the related service page.
 * TODO(owner): two briefs are not written because they need real local prices:
 *   "How much does a website cost in Armenia?" and "Product photography prices in Yerevan".
 *   Supply a price range (or approve the factor-only version) and they can be added here.
 */
export type PostBlock = { h2: string; paragraphs?: string[]; list?: string[] };

export type Post = {
  slug: string;
  title: string;
  /** under 155 characters */
  description: string;
  /** ISO date */
  published: string;
  updated?: string;
  intro: string;
  blocks: PostBlock[];
  cta: { text: string; label: string; href: string };
  related: { label: string; href: string }[];
};

export const POSTS: Post[] = [
  {
    slug: "custom-website-vs-template",
    title: "Custom Website vs Template for a Small Business",
    description:
      "Should a small business pay for a custom website or start from a template? Here is how to decide, based on goals, speed, growth and search visibility.",
    published: "2026-12-22",
    intro:
      "Both options can work. The right choice depends on what the website has to do for your business, how fast you need it and how much it will change in the next two years. Here is a plain way to decide.",
    blocks: [
      {
        h2: "When a template is enough",
        paragraphs: [
          "A template suits a simple presence: who you are, what you offer, how to reach you. If you need a site live quickly, your needs are standard and you are happy to look similar to other sites in your field, a template is a sensible start.",
        ],
      },
      {
        h2: "When a custom website pays off",
        list: [
          "You sell something that needs a special path, such as booking, ordering, quotes or a catalogue with filters.",
          "Your brand is a selling point and the site should look and feel like nobody else's.",
          "You need to connect the site to other tools, for example a CRM, a warehouse system or automated messages.",
          "Speed and search visibility matter, so the page structure and code should be clean and light.",
          "You expect to add features over time without rebuilding from scratch.",
        ],
      },
      {
        h2: "Questions to ask before you decide",
        list: [
          "What is the one action a visitor must take (call, book, buy)? Can the template make that action obvious?",
          "Will we need features the template does not offer in a year?",
          "Who will own and maintain the site, and what happens if the template or plugin is discontinued?",
          "How fast does the template load on a mid-range phone?",
        ],
      },
      {
        h2: "Cost is more than the first invoice",
        paragraphs: [
          "A template usually costs less at the start. A custom site usually costs more at the start but can save money later if you would otherwise pay for plugins, workarounds or a rebuild. Ask for both options in writing and compare what each one includes, not only the first price.",
        ],
      },
    ],
    cta: {
      text: "Not sure which one fits your business? Tell us what the site must do and we will give you an honest recommendation.",
      label: "See website and app design",
      href: "/webdesign",
    },
    related: [{ label: "Website & Mobile App Design in Yerevan", href: "/webdesign" }],
  },
  {
    slug: "prepare-apartment-for-real-estate-photos",
    title: "How to Prepare an Apartment for Real Estate Photos",
    description:
      "A simple checklist to get an apartment ready for a photo shoot: declutter, light, staging and small fixes that make listing photos look their best.",
    published: "2026-12-22",
    intro:
      "Good listing photos start before the photographer arrives. A tidy, bright, simple space photographs better and saves editing time. Use this checklist the day before the shoot.",
    blocks: [
      {
        h2: "Clear surfaces and remove clutter",
        list: [
          "Clear kitchen counters and bathroom surfaces, keeping at most one or two nice items.",
          "Remove magnets, notes and photos from the fridge.",
          "Put away cleaning products, toothbrushes, towels in use and laundry.",
          "Hide cables and remote controls, and take bins out of sight.",
        ],
      },
      {
        h2: "Make every room bright",
        list: [
          "Clean the windows. Open curtains and blinds fully.",
          "Replace burnt-out bulbs and use bulbs of the same colour temperature in each room.",
          "Switch on all lights, even during the day. The photographer will decide what to keep on.",
        ],
      },
      {
        h2: "Stage simply",
        list: [
          "Make the beds with clean, plain linen.",
          "Straighten chairs and sofa cushions, and align rugs.",
          "Remove personal items such as family photos and documents.",
          "Add fresh flowers, a bowl of fruit or a plant if it suits the space.",
        ],
      },
      {
        h2: "Think about the outside too",
        paragraphs: [
          "Move cars away from the entrance, clear the balcony, and tidy the stairwell or entrance if you can. If the view is a selling point, plan the shoot for the time of day when it looks best.",
        ],
      },
      {
        h2: "Plan the day with your photographer",
        paragraphs: [
          "Tell the photographer which spaces matter most, whether you need exteriors and views, and where the listing will appear. We share a short checklist when we agree the shoot, and we edit the final images for even light and true colour.",
        ],
      },
    ],
    cta: {
      text: "Need photos for a listing, a rental or a design portfolio? Tell us about the property and we will send a quote.",
      label: "See real estate and interior photography",
      href: "/photography/property",
    },
    related: [{ label: "Real Estate & Interior Photography in Yerevan", href: "/photography/property" }],
  },
  {
    slug: "what-can-n8n-automate-for-a-small-business",
    title: "What Can n8n Automate for a Small Business?",
    description:
      "n8n connects the tools you already use so repetitive tasks run on their own. See practical examples for a small business, and what to automate first.",
    published: "2026-12-22",
    intro:
      "n8n is a workflow automation tool. It connects apps and services, so when something happens in one place (a form is sent, an order arrives), the next steps happen automatically. Here are practical examples for a small business.",
    blocks: [
      {
        h2: "Examples worth automating",
        list: [
          "Send new website enquiries to a CRM or spreadsheet and notify you in a messenger.",
          "Send a confirmation message when a customer books or orders.",
          "Update stock or order status between your shop and your warehouse tool.",
          "Collect reviews or feedback after a purchase or a visit.",
          "Create invoices or reports from data you already have.",
          "Answer common questions from your own data using an AI step, with a person checking sensitive replies.",
        ],
      },
      {
        h2: "What to automate first",
        paragraphs: [
          "Start with a task that is repeated often, follows the same steps every time and wastes staff time. Copying enquiries into a sheet is a typical first candidate. Avoid automating a process that is still unclear, because automation makes a messy process faster, not better.",
        ],
      },
      {
        h2: "Where AI fits",
        paragraphs: [
          "AI steps can read, summarise or draft text inside a workflow. They work best on tasks where a mistake is cheap, or where a person approves the result. They are not a replacement for a clear process.",
        ],
      },
      {
        h2: "What we do",
        paragraphs: [
          "We can connect your website or tools to n8n workflows and add AI steps where they help. We start by mapping the task you want to remove, then build and test it with you before it goes live.",
        ],
      },
    ],
    cta: {
      text: "Have a repetitive task in mind? Describe it and we will tell you whether it can be automated.",
      label: "See website and app design",
      href: "/webdesign",
    },
    related: [{ label: "Website & Mobile App Design in Yerevan", href: "/webdesign" }],
  },
  {
    slug: "how-restaurants-in-yerevan-get-more-customers-online",
    title: "How Restaurants in Yerevan Can Get More Customers Online",
    description:
      "Practical steps for restaurants and cafés in Yerevan: a clear website, good food photos, Google Maps details and a simple way to book or order.",
    published: "2026-12-22",
    intro:
      "Most guests decide where to eat on their phone. Four things matter most: they can find you, your place looks good, your menu is clear, and booking or ordering is easy.",
    blocks: [
      {
        h2: "1. Make sure people can find you",
        list: [
          "Keep your name, address, phone number and opening hours identical on your website, Google Maps and social pages.",
          "Add your location to Google Maps and keep your hours current, including holidays.",
          "Give your website a page that says clearly what you serve and where you are.",
        ],
      },
      {
        h2: "2. Show the food and the place",
        paragraphs: [
          "People judge a restaurant by its photos before they read a word. Use sharp, bright photos of your real dishes and your real interior. Dark, blurry or stock images make guests doubt the quality.",
        ],
      },
      {
        h2: "3. Put the menu where it is easy to read",
        paragraphs: [
          "Publish the menu as text on your site, not only as a PDF or an image. Text loads fast on a phone, can be found by Google and is easy to update.",
        ],
      },
      {
        h2: "4. Make booking and ordering one tap away",
        paragraphs: [
          "Put a clear Call or Book button at the top of every page. Add a tap-to-call link and, if you use them, WhatsApp or Telegram. Every extra step costs you guests.",
        ],
      },
      {
        h2: "5. Use social media with a plan",
        paragraphs: [
          "Decide what each channel is for, post real photos regularly and answer messages quickly. A short written plan beats posting whenever you remember.",
        ],
      },
    ],
    cta: {
      text: "We design websites, take food and interior photos and plan marketing for restaurants and cafés in Yerevan. Tell us what you need.",
      label: "See marketing strategy",
      href: "/marketing",
    },
    related: [
      { label: "Website & Mobile App Design in Yerevan", href: "/webdesign" },
      { label: "Brand Photography in Yerevan", href: "/photography" },
      { label: "Marketing Strategy in Yerevan", href: "/marketing" },
    ],
  },
];

export const postPath = (slug: string) => `/blog/${slug}`;
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
