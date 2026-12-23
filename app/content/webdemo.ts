import type { SiteLang } from "../lib/lang";

/**
 * Every visible string of the three interactive demos on /webdesign, plus the "clients" strip, in each language.
 * Codes, brand names and sample data (SKU-204, BK-4821, Fernwood Studio, Slack, n8n, prices, clock times) stay Latin on purpose.
 * The English values are exactly the strings the demos always had.
 *
 * TODO(owner): the Armenian and Persian values are NOT reviewed by a native speaker.
 */
export type DemoText = {
  dir: "ltr" | "rtl";
  /** Digits for running text: Persian digits in Persian, unchanged elsewhere. */
  num: (n: number | string) => string;
  /** Keeps an arithmetic expression in left-to-right order inside right-to-left text. */
  ltr: (s: string) => string;
  /** Punctuation that ends a step label before its caption. */
  stop: string;
  chrome: {
    sampleData: string;
    nextStep: string;
    stepOf: (n: number, total: number) => string;
    current: string;
    pause: string;
    resume: string;
  };
  accordion: {
    eyebrow: string;
    title: string;
    srTitle: string;
    view: string;
    hide: string;
    rows: Record<"warehouse" | "ai" | "app", { title: string; line: string }>;
  };
  booking: {
    progress: string;
    steps: { label: string }[];
    caption: { discover: string; time: (day: string, time: string) => string; confirm: (id: string) => string; app: string };
    nav: [string, string, string];
    book: string;
    ourServices: string;
    headline: string;
    services: { deep: string; facial: string; sports: string };
    minutes: (n: number) => string;
    choose: string;
    pickTime: string;
    days: [string, string, string];
    review: string;
    confirmBtn: string;
    confirmed: (id: string) => string;
    booked: string;
    alsoApp: string;
    goodMorning: string;
    hi: (first: string) => string;
    guest: string;
    guestFirst: string;
    upcoming: string;
    none: string;
    noneHint: string;
    statusConfirmed: string;
    addCalendar: string;
    tabs: [string, string, string];
    disclaimer: string;
  };
  slack: {
    progress: string;
    steps: { label: string }[];
    caption: {
      question: (qty: number, sku: string) => string;
      trigger: string;
      extract: (sku: string, qty: number) => string;
      lookup: (sum: string, total: number) => string;
      reply: string;
    };
    nodes: { slack: { title: string; sub: string; detail: string }; n8n: { title: string; sub: string; detail: string }; ai: { title: string; sub: string }; stock: { title: string; sub: string; detail: (sum: string, total: number, qty: number) => string }; reply: { title: string; sub: string; detail: string } };
    chip: (qty: number, sku: string) => string;
    channelNote: string;
    asked: (qty: number, sku: string) => string;
    user: string;
    bot: string;
    appTag: string;
    answer: (total: number) => string;
    viewStock: string;
    warehouse: string;
    waiting: string;
    composer: string;
    workflow: string;
    done: string;
    disclaimer: string;
  };
  warehouse: {
    progress: string;
    steps: { label: string; caption: string }[];
    crmStatus: [string, string, string, string, string];
    invLine: [string, string, string, string, string];
    crmSub: string;
    order: (id: string) => string;
    orderMeta: (units: number) => string;
    customer: string;
    invTitle: string;
    invSub: string;
    needs: (id: string, units: number) => string;
    recordTitle: string;
    shipped: string;
    pending: string;
    warehouse: (k: string) => string;
    inStock: string;
    unit: (n: number) => string;
    verdict: { enough: string; none: string; short: string; reserved: (n: number) => string; dispatched: (n: number) => string; shipped: (n: number) => string };
    warehousesAria: string;
  };
  clients: {
    eyebrow: string;
    title: string;
    counter: string;
    demoTag: string;
    visit: (name: string) => string;
    visitDemo: (name: string) => string;
    logoAlt: (name: string) => string;
    note: string;
  };
};

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const faNum = (n: number | string) => String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
const isolate = (s: string) => `\u2066${s}\u2069`;
const same = (n: number | string) => String(n);
const id = (s: string) => s;

const EN: DemoText = {
  dir: "ltr",
  num: same,
  ltr: id,
  stop: ".",
  chrome: {
    sampleData: "Interactive demo · sample data",
    nextStep: "Next step",
    stepOf: (n, t) => `Step ${n} of ${t} · `,
    current: " (current step)",
    pause: "Pause animations",
    resume: "Resume animations",
  },
  accordion: {
    eyebrow: "OUR WORK",
    title: "See how it works",
    srTitle: "See how it works: three interactive demos",
    view: "View demo",
    hide: "Hide demo",
    rows: {
      warehouse: { title: "Warehouse + CRM", line: "Follow one order across three connected warehouses." },
      ai: { title: "AI + n8n Automation", line: "See Slack answer a stock question using inventory data." },
      app: { title: "Website + Mobile App", line: "Follow one booking from the website to the app." },
    },
  },
  booking: {
    progress: "Booking steps",
    steps: [{ label: "Discover" }, { label: "Choose a time" }, { label: "Confirm" }, { label: "In the app" }],
    caption: {
      discover: "A visitor finds a service on the website.",
      time: (d, t) => `They pick ${d} at ${t}.`,
      confirm: (i) => `One tap confirms it. The booking gets the ID ${i}.`,
      app: "The same booking, time and status now appear in the mobile app.",
    },
    nav: ["Services", "About", "Contact"],
    book: "Book",
    ourServices: "Our services",
    headline: "Restore, in an hour.",
    services: { deep: "Deep tissue massage", facial: "Express facial", sports: "Sports recovery" },
    minutes: (n) => `${n} min`,
    choose: "Choose",
    pickTime: "Pick a time",
    days: ["Wed 17 Dec", "Thu 18 Dec", "Fri 19 Dec"],
    review: "Review and confirm",
    confirmBtn: "Confirm booking",
    confirmed: (i) => `Booking confirmed · ${i}`,
    booked: "You’re booked",
    alsoApp: "Also available in the Fernwood app.",
    goodMorning: "Good morning",
    hi: (f) => `Hi, ${f}`,
    guest: "Sample Guest",
    guestFirst: "Sample",
    upcoming: "Upcoming",
    none: "No bookings yet",
    noneHint: "New bookings from the website show up here.",
    statusConfirmed: "Confirmed",
    addCalendar: "Add to calendar",
    tabs: ["Home", "Bookings", "Profile"],
    disclaimer: "Fictional business and made-up booking. Nothing is requested, stored or booked.",
  },
  slack: {
    progress: "Automation steps",
    steps: [{ label: "Question" }, { label: "n8n trigger" }, { label: "AI extraction" }, { label: "Stock lookup" }, { label: "Slack reply" }],
    caption: {
      question: (q, s) => `A teammate asks in Slack: “Can we ship ${q} units of ${s} today?”`,
      trigger: "An n8n workflow picks up the message and starts a run.",
      extract: (s, q) => `AI only reads the sentence and pulls out two fields: ${s} and quantity ${q}. It does not answer.`,
      lookup: (sum, t) => `n8n reads structured stock for each warehouse, then adds it up with plain code: ${sum} = ${t}.`,
      reply: "The answer goes back to the thread. Read-only: nothing is reserved, posted or purchased.",
    },
    nodes: {
      slack: { title: "Slack", sub: "New message in #warehouse-ops", detail: "Message from @maya received" },
      n8n: { title: "n8n", sub: "Workflow starts", detail: "Trigger → extract → look up → reply" },
      ai: { title: "AI extraction", sub: "Understands the question" },
      stock: { title: "Inventory lookup", sub: "Structured stock data, per warehouse", detail: (sum, t, q) => `Code node: ${sum} = ${t} ≥ ${q}. No LLM guess.` },
      reply: { title: "Slack reply", sub: "Answer in the same thread", detail: "Mock reply drafted, not sent anywhere" },
    },
    chip: (q, s) => `Can we ship ${q} units of ${s} today?`,
    channelNote: "Sample conversation",
    asked: (q, s) => `Can we ship ${q} units of ${s} today?`,
    user: "Maya",
    bot: "Stock Bot",
    appTag: "App",
    answer: (t) => `Yes. ${t} available across 3 warehouses.`,
    viewStock: "View stock by location",
    warehouse: "Warehouse ",
    waiting: "Waiting for the workflow…",
    composer: "Message #warehouse-ops",
    workflow: "Workflow",
    done: "Done",
    disclaimer: "Read-only example with made-up data. No live Slack, stock system or AI service is called.",
  },
  warehouse: {
    progress: "Workflow steps",
    steps: [
      { label: "New order", caption: "A sample order appears in the CRM and reaches Inventory & Orders." },
      { label: "Check stock", caption: "Inventory & Orders checks all three warehouses. The order needs 5 units." },
      { label: "Reserve stock", caption: "Warehouse B has enough stock, so 5 units are reserved there." },
      { label: "Dispatch", caption: "The shipment leaves Warehouse B. Its stock updates and the status returns to the CRM." },
      { label: "Customer update", caption: "The same order now shows Shipped on the customer record." },
    ],
    crmStatus: ["New", "Checking stock", "Stock reserved", "Dispatched", "Shipped"],
    invLine: ["Order received from the CRM", "Checking all three warehouses", "5 units reserved at Warehouse B", "Shipment created, stock updated", "Order complete"],
    crmSub: "Customer management",
    order: (i) => `Order ${i}`,
    orderMeta: (u) => `${u} units · Sample Customer`,
    customer: "Sample Customer",
    invTitle: "Inventory & Orders",
    invSub: "Shared across all warehouses",
    needs: (i, u) => `Order ${i} · needs ${u} units`,
    recordTitle: "Customer Record",
    shipped: "Shipped",
    pending: "Pending",
    warehouse: (k) => `Warehouse ${k}`,
    inStock: "In stock",
    unit: (n) => (n === 1 ? "unit" : "units"),
    verdict: { enough: "Enough", none: "None", short: "Short", reserved: (n) => `${n} reserved`, dispatched: (n) => `${n} dispatched`, shipped: (n) => `${n} shipped` },
    warehousesAria: "Warehouses",
  },
  clients: {
    eyebrow: "Trusted by",
    title: "Brands we've helped grow online",
    counter: "Client websites live",
    demoTag: "Demo",
    visit: (n) => `Visit the ${n} website, opens in a new tab`,
    visitDemo: (n) => `Visit ${n} demo project, opens in a new tab`,
    logoAlt: (n) => `${n} website logo`,
    note: "Tagged “Demo”: concept projects we built to show our work, not live client sites.",
  },
};

const HY: DemoText = {
  dir: "ltr",
  num: same,
  ltr: id,
  stop: "։",
  chrome: {
    sampleData: "Ինտերակտիվ դեմո · նմուշային տվյալներ",
    nextStep: "Հաջորդ քայլը",
    stepOf: (n, t) => `Քայլ ${n}/${t} · `,
    current: " (ընթացիկ քայլ)",
    pause: "Դադարեցնել անիմացիաները",
    resume: "Վերսկսել անիմացիաները",
  },
  accordion: {
    eyebrow: "Մեր աշխատանքները",
    title: "Տեսեք, թե ինչպես է աշխատում",
    srTitle: "Տեսեք, թե ինչպես է աշխատում՝ երեք ինտերակտիվ դեմո",
    view: "Տեսնել դեմոն",
    hide: "Թաքցնել դեմոն",
    rows: {
      warehouse: { title: "Պահեստ + CRM", line: "Հետևեք մեկ պատվերին երեք փոխկապակցված պահեստներում։" },
      ai: { title: "AI + n8n ավտոմատացում", line: "Տեսեք, թե ինչպես է Slack-ը պահեստի մնացորդի հարցին պատասխանում գույքագրման տվյալներով։" },
      app: { title: "Կայք + բջջային հավելված", line: "Հետևեք մեկ ամրագրմանը՝ կայքից մինչև հավելված։" },
    },
  },
  booking: {
    progress: "Ամրագրման քայլեր",
    steps: [{ label: "Բացահայտում" }, { label: "Ժամի ընտրություն" }, { label: "Հաստատում" }, { label: "Հավելվածում" }],
    caption: {
      discover: "Այցելուն կայքում գտնում է ծառայություն։",
      time: (d, t) => `Նա ընտրում է ${d}՝ ժամը ${t}։`,
      confirm: (i) => `Մեկ հպումով ամրագրումը հաստատվում է։ Ամրագրումն ստանում է ${i} համարը։`,
      app: "Նույն ամրագրումը, ժամը և կարգավիճակն այժմ երևում են բջջային հավելվածում։",
    },
    nav: ["Ծառայություններ", "Մեր մասին", "Կապ"],
    book: "Ամրագրել",
    ourServices: "Մեր ծառայությունները",
    headline: "Վերականգնվեք մեկ ժամում։",
    services: { deep: "Խորը մասաժ", facial: "Էքսպրես դեմքի խնամք", sports: "Սպորտային վերականգնում" },
    minutes: (n) => `${n} րոպե`,
    choose: "Ընտրել",
    pickTime: "Ընտրեք ժամը",
    days: ["Չրք 17 դեկ", "Հնգ 18 դեկ", "Ուր 19 դեկ"],
    review: "Ստուգեք և հաստատեք",
    confirmBtn: "Հաստատել ամրագրումը",
    confirmed: (i) => `Ամրագրումը հաստատված է · ${i}`,
    booked: "Դուք ամրագրել եք",
    alsoApp: "Հասանելի է նաև Fernwood հավելվածում։",
    goodMorning: "Բարի լույս",
    hi: (f) => `Ողջույն, ${f}`,
    guest: "Նմուշ Հյուր",
    guestFirst: "Նմուշ",
    upcoming: "Առաջիկա",
    none: "Դեռ ամրագրումներ չկան",
    noneHint: "Կայքից կատարված նոր ամրագրումները կհայտնվեն այստեղ։",
    statusConfirmed: "Հաստատված",
    addCalendar: "Ավելացնել օրացույցին",
    tabs: ["Գլխավոր", "Ամրագրումներ", "Պրոֆիլ"],
    disclaimer: "Երևակայական բիզնես և մտացածին ամրագրում։ Ոչինչ չի պահանջվում, չի պահպանվում և չի ամրագրվում։",
  },
  slack: {
    progress: "Ավտոմատացման քայլեր",
    steps: [{ label: "Հարց" }, { label: "n8n-ի գործարկում" }, { label: "AI-ով տվյալների հանում" }, { label: "Մնացորդի ստուգում" }, { label: "Պատասխան Slack-ում" }],
    caption: {
      question: (q, s) => `Թիմակիցը Slack-ում հարցնում է՝ «Այսօր կարո՞ղ ենք առաքել ${s}-ի ${q} միավոր»։`,
      trigger: "n8n-ի աշխատանքային հոսքը վերցնում է հաղորդագրությունը և սկսում գործարկումը։",
      extract: (s, q) => `AI-ը միայն կարդում է նախադասությունը և հանում երկու դաշտ՝ ${s} և քանակ ${q}։ Այն չի պատասխանում։`,
      lookup: (sum, t) => `n8n-ը կարդում է յուրաքանչյուր պահեստի կառուցվածքային մնացորդը, ապա պարզ կոդով գումարում է՝ ${sum} = ${t}։`,
      reply: "Պատասխանը վերադառնում է նույն թեմային։ Միայն կարդալու ռեժիմ. ոչինչ չի ամրագրվում, չի հրապարակվում և չի գնվում։",
    },
    nodes: {
      slack: { title: "Slack", sub: "Նոր հաղորդագրություն #warehouse-ops-ում", detail: "Ստացվել է @maya-ի հաղորդագրությունը" },
      n8n: { title: "n8n", sub: "Աշխատանքային հոսքը սկսվում է", detail: "Գործարկում → հանում → որոնում → պատասխան" },
      ai: { title: "AI-ով տվյալների հանում", sub: "Հասկանում է հարցը" },
      stock: { title: "Մնացորդի ստուգում", sub: "Կառուցվածքային մնացորդի տվյալներ՝ ըստ պահեստի", detail: (sum, t, q) => `Code node. ${sum} = ${t} ≥ ${q}։ Առանց LLM-ի կռահումների։` },
      reply: { title: "Պատասխան Slack-ում", sub: "Պատասխան նույն թեմայում", detail: "Օրինակային պատասխանը պատրաստված է, բայց ոչ մի տեղ չի ուղարկվում" },
    },
    chip: (q, s) => `Այսօր կարո՞ղ ենք առաքել ${s}-ի ${q} միավոր։`,
    channelNote: "Նմուշային զրույց",
    asked: (q, s) => `Այսօր կարո՞ղ ենք առաքել ${s}-ի ${q} միավոր։`,
    user: "Մայա",
    bot: "Պահեստի բոտ",
    appTag: "Հավելված",
    answer: (t) => `Այո։ 3 պահեստում հասանելի է ${t} միավոր։`,
    viewStock: "Տեսնել մնացորդն ըստ վայրի",
    warehouse: "Պահեստ ",
    waiting: "Սպասում է աշխատանքային հոսքին…",
    composer: "Հաղորդագրություն #warehouse-ops",
    workflow: "Աշխատանքային հոսք",
    done: "Կատարված է",
    disclaimer: "Միայն կարդալու օրինակ՝ մտացածին տվյալներով։ Ոչ մի իրական Slack, պահեստային համակարգ կամ AI ծառայություն չի կանչվում։",
  },
  warehouse: {
    progress: "Աշխատանքային քայլեր",
    steps: [
      { label: "Նոր պատվեր", caption: "Նմուշային պատվերը հայտնվում է CRM-ում և հասնում «Գույքագրում և պատվերներ» մոդուլին։" },
      { label: "Մնացորդի ստուգում", caption: "«Գույքագրում և պատվերներ» մոդուլը ստուգում է բոլոր երեք պահեստները։ Պատվերի համար պետք է 5 հատ։" },
      { label: "Մնացորդի ամրագրում", caption: "B պահեստում բավարար մնացորդ կա, ուստի այնտեղ ամրագրվում է 5 հատ։" },
      { label: "Առաքում", caption: "Առաքումը դուրս է գալիս B պահեստից։ Նրա մնացորդը թարմացվում է, իսկ կարգավիճակը վերադառնում է CRM։" },
      { label: "Հաճախորդի թարմացում", caption: "Նույն պատվերը հաճախորդի քարտում այժմ ցուցադրվում է որպես «Առաքված»։" },
    ],
    crmStatus: ["Նոր", "Ստուգվում է մնացորդը", "Մնացորդն ամրագրված է", "Ուղարկված է", "Առաքված է"],
    invLine: ["Պատվերը ստացվել է CRM-ից", "Ստուգվում են բոլոր երեք պահեստները", "B պահեստում ամրագրված է 5 հատ", "Առաքումը ստեղծված է, մնացորդը թարմացված է", "Պատվերն ավարտված է"],
    crmSub: "Հաճախորդների կառավարում",
    order: (i) => `Պատվեր ${i}`,
    orderMeta: (u) => `${u} հատ · Նմուշային հաճախորդ`,
    customer: "Նմուշային հաճախորդ",
    invTitle: "Գույքագրում և պատվերներ",
    invSub: "Ընդհանուր բոլոր պահեստների համար",
    needs: (i, u) => `Պատվեր ${i} · պետք է ${u} հատ`,
    recordTitle: "Հաճախորդի քարտ",
    shipped: "Առաքված է",
    pending: "Սպասման մեջ",
    warehouse: (k) => `Պահեստ ${k}`,
    inStock: "Մնացորդ",
    unit: () => "հատ",
    verdict: { enough: "Բավարար", none: "Չկա", short: "Անբավարար", reserved: (n) => `${n} ամրագրված`, dispatched: (n) => `${n} ուղարկված`, shipped: (n) => `${n} առաքված` },
    warehousesAria: "Պահեստներ",
  },
  clients: {
    eyebrow: "Մեզ վստահում են",
    title: "Բրենդներ, որոնց օգնել ենք աճել առցանց",
    counter: "Գործող հաճախորդների կայքեր",
    demoTag: "Դեմո",
    visit: (n) => `Այցելեք ${n} կայքը, բացվում է նոր ներդիրում`,
    visitDemo: (n) => `Այցելեք ${n} դեմո նախագիծը, բացվում է նոր ներդիրում`,
    logoAlt: (n) => `${n} կայքի լոգո`,
    note: "«Դեմո» նշումով նախագծերը գաղափարային նախագծեր են. պատրաստել ենք դրանք մեր աշխատանքը ցուցադրելու համար, դրանք հաճախորդների գործող կայքեր չեն։",
  },
};

const FA: DemoText = {
  dir: "rtl",
  num: faNum,
  ltr: isolate,
  stop: ".",
  chrome: {
    sampleData: "دموی تعاملی · داده‌های نمونه",
    nextStep: "گام بعدی",
    stepOf: (n, t) => `گام ${faNum(n)} از ${faNum(t)} · `,
    current: " (گام فعلی)",
    pause: "توقف انیمیشن‌ها",
    resume: "ادامه انیمیشن‌ها",
  },
  accordion: {
    eyebrow: "نمونه‌کارها",
    title: "ببینید چطور کار می‌کند",
    srTitle: "ببینید چطور کار می‌کند: سه دموی تعاملی",
    view: "مشاهده دمو",
    hide: "پنهان کردن دمو",
    rows: {
      warehouse: { title: "انبار + CRM", line: "یک سفارش را در سه انبار متصل به هم دنبال کنید." },
      ai: { title: "اتوماسیون AI + n8n", line: "ببینید Slack چطور با داده‌های موجودی به یک پرسش درباره انبار پاسخ می‌دهد." },
      app: { title: "سایت + اپلیکیشن موبایل", line: "یک رزرو را از سایت تا اپلیکیشن دنبال کنید." },
    },
  },
  booking: {
    progress: "مراحل رزرو",
    steps: [{ label: "کشف" }, { label: "انتخاب زمان" }, { label: "تأیید" }, { label: "در اپلیکیشن" }],
    caption: {
      discover: "بازدیدکننده در سایت یک خدمت پیدا می‌کند.",
      time: (d, t) => `او ${d} ساعت ${t} را انتخاب می‌کند.`,
      confirm: (i) => `با یک ضربه، رزرو تأیید می‌شود. شناسه رزرو ${i} است.`,
      app: "همان رزرو، با همان زمان و وضعیت، حالا در اپلیکیشن موبایل هم دیده می‌شود.",
    },
    nav: ["خدمات", "درباره ما", "تماس"],
    book: "رزرو",
    ourServices: "خدمات ما",
    headline: "در یک ساعت، تازه‌نفس شوید.",
    services: { deep: "ماساژ عمیق", facial: "مراقبت سریع پوست", sports: "ریکاوری ورزشی" },
    minutes: (n) => `${faNum(n)} دقیقه`,
    choose: "انتخاب",
    pickTime: "زمان را انتخاب کنید",
    days: ["چهارشنبه ۱۷ دسامبر", "پنجشنبه ۱۸ دسامبر", "جمعه ۱۹ دسامبر"],
    review: "بررسی و تأیید",
    confirmBtn: "تأیید رزرو",
    confirmed: (i) => `رزرو تأیید شد · ${i}`,
    booked: "رزرو شما ثبت شد",
    alsoApp: "در اپلیکیشن Fernwood هم در دسترس است.",
    goodMorning: "صبح بخیر",
    hi: (f) => `سلام، ${f}`,
    guest: "مهمان نمونه",
    guestFirst: "مهمان",
    upcoming: "پیش رو",
    none: "هنوز رزروی ندارید",
    noneHint: "رزروهای جدیدی که از سایت ثبت شود اینجا نمایش داده می‌شود.",
    statusConfirmed: "تأیید شده",
    addCalendar: "افزودن به تقویم",
    tabs: ["خانه", "رزروها", "نمایه"],
    disclaimer: "کسب‌وکار و رزرو، هر دو فرضی‌اند. هیچ چیزی درخواست، ذخیره یا رزرو نمی‌شود.",
  },
  slack: {
    progress: "مراحل اتوماسیون",
    steps: [{ label: "پرسش" }, { label: "راه‌انداز n8n" }, { label: "استخراج با هوش مصنوعی" }, { label: "جست‌وجوی موجودی" }, { label: "پاسخ در Slack" }],
    caption: {
      question: (q, s) => `یکی از هم‌تیمی‌ها در Slack می‌پرسد: «امروز می‌توانیم ${faNum(q)} عدد از ${s} را ارسال کنیم؟»`,
      trigger: "یک جریان کاری n8n پیام را برمی‌دارد و اجرای تازه‌ای را شروع می‌کند.",
      extract: (s, q) => `هوش مصنوعی فقط جمله را می‌خواند و دو فیلد را بیرون می‌کشد: ${s} و تعداد ${faNum(q)}. خودش پاسخ نمی‌دهد.`,
      lookup: (sum, t) => `n8n موجودی ساختاریافته هر انبار را می‌خواند و بعد با کد ساده جمع می‌زند: ${isolate(`${sum} = ${faNum(t)}`)}.`,
      reply: "پاسخ به همان رشته گفتگو برمی‌گردد. فقط خواندنی است: چیزی رزرو، ارسال یا خریداری نمی‌شود.",
    },
    nodes: {
      slack: { title: "Slack", sub: "پیام جدید در #warehouse-ops", detail: "پیام @maya دریافت شد" },
      n8n: { title: "n8n", sub: "جریان کاری شروع می‌شود", detail: "راه‌انداز ← استخراج ← جست‌وجو ← پاسخ" },
      ai: { title: "استخراج با هوش مصنوعی", sub: "پرسش را می‌فهمد" },
      stock: { title: "جست‌وجوی موجودی", sub: "داده‌های ساختاریافته موجودی، به تفکیک انبار", detail: (sum, t, q) => `گره Code: ${isolate(`${sum} = ${faNum(t)} ≥ ${faNum(q)}`)}. بدون حدس مدل زبانی.` },
      reply: { title: "پاسخ در Slack", sub: "پاسخ در همان رشته گفتگو", detail: "پاسخ نمونه آماده شده، اما جایی ارسال نمی‌شود" },
    },
    chip: (q, s) => `امروز می‌توانیم ${faNum(q)} عدد از ${s} را ارسال کنیم؟`,
    channelNote: "گفتگوی نمونه",
    asked: (q, s) => `امروز می‌توانیم ${faNum(q)} عدد از ${s} را ارسال کنیم؟`,
    user: "مایا",
    bot: "ربات موجودی",
    appTag: "برنامه",
    answer: (t) => `بله. در ${faNum(3)} انبار، ${faNum(t)} عدد موجود است.`,
    viewStock: "مشاهده موجودی به تفکیک مکان",
    warehouse: "انبار ",
    waiting: "در انتظار جریان کاری…",
    composer: "پیام به #warehouse-ops",
    workflow: "جریان کاری",
    done: "انجام شد",
    disclaimer: "نمونه‌ای فقط‌خواندنی با داده‌های ساختگی. هیچ Slack، سیستم موجودی یا سرویس هوش مصنوعی واقعی فراخوانی نمی‌شود.",
  },
  warehouse: {
    progress: "مراحل جریان کاری",
    steps: [
      { label: "سفارش جدید", caption: "یک سفارش نمونه در CRM ظاهر می‌شود و به «موجودی و سفارش‌ها» می‌رسد." },
      { label: "بررسی موجودی", caption: "«موجودی و سفارش‌ها» هر سه انبار را بررسی می‌کند. سفارش به ۵ عدد نیاز دارد." },
      { label: "رزرو موجودی", caption: "انبار B موجودی کافی دارد، پس ۵ عدد همان‌جا رزرو می‌شود." },
      { label: "ارسال", caption: "محموله از انبار B خارج می‌شود. موجودی آن به‌روز می‌شود و وضعیت به CRM برمی‌گردد." },
      { label: "به‌روزرسانی مشتری", caption: "همان سفارش حالا در پرونده مشتری «ارسال شد» نشان داده می‌شود." },
    ],
    crmStatus: ["جدید", "در حال بررسی موجودی", "موجودی رزرو شد", "خارج‌شده از انبار", "ارسال شد"],
    invLine: ["سفارش از CRM دریافت شد", "بررسی هر سه انبار", "۵ عدد در انبار B رزرو شد", "محموله ایجاد و موجودی به‌روز شد", "سفارش تکمیل شد"],
    crmSub: "مدیریت مشتریان",
    order: (i) => `سفارش ${isolate(i)}`,
    orderMeta: (u) => `${faNum(u)} عدد · مشتری نمونه`,
    customer: "مشتری نمونه",
    invTitle: "موجودی و سفارش‌ها",
    invSub: "مشترک بین همه انبارها",
    needs: (i, u) => `سفارش ${isolate(i)} · نیاز به ${faNum(u)} عدد`,
    recordTitle: "پرونده مشتری",
    shipped: "ارسال شد",
    pending: "در انتظار",
    warehouse: (k) => `انبار ${k}`,
    inStock: "موجودی",
    unit: () => "عدد",
    verdict: { enough: "کافی", none: "ندارد", short: "ناکافی", reserved: (n) => `${faNum(n)} رزرو شد`, dispatched: (n) => `${faNum(n)} عدد خارج شد`, shipped: (n) => `${faNum(n)} عدد ارسال شد` },
    warehousesAria: "انبارها",
  },
  clients: {
    eyebrow: "مورد اعتماد",
    title: "برندهایی که به رشد آنلاینشان کمک کرده‌ایم",
    counter: "سایت مشتریان در حال فعالیت",
    demoTag: "نمونه",
    visit: (n) => `بازدید از سایت ${n}، در تب جدید باز می‌شود`,
    visitDemo: (n) => `بازدید از پروژه نمونه ${n}، در تب جدید باز می‌شود`,
    logoAlt: (n) => `لوگوی سایت ${n}`,
    note: "پروژه‌های دارای برچسب «نمونه»، پروژه‌های مفهومی‌اند که برای نمایش کارمان ساخته‌ایم، نه سایت‌های فعال مشتریان.",
  },
};

export const DEMO_TEXT: Record<SiteLang, DemoText> = { en: EN, hy: HY, fa: FA };
