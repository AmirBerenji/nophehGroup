import { HOME, type HomeContent } from "./home";

/**
 * Armenian (Eastern Armenian, reformed spelling) home page copy.
 * TODO(owner): not reviewed by a native speaker. Slogan, names and glossary terms are marked in docs/translation-review.md.
 * Names stay in Latin letters until the owner confirms the Armenian spelling of "Amir Berenji" and "Maral Amirkiantehran".
 */
export const HOME_HY: HomeContent = {
  path: "/hy",
  seo: {
    title: "Կայքեր և լուսանկարահանում Երևանում | Nofeh Code Studio",
    description:
      "Երևանյան ստուդիա՝ կայքերի, բջջային հավելվածների, բրենդի լուսանկարահանման և մարքեթինգային ռազմավարության համար։ Կապվեք մեզ հետ։",
  },
  hero: {
    pill: "Ստեղծագործական և թվային ստուդիա · Երևան, Հայաստան",
    brandLine: HOME.hero.brandLine,
    h1: "Կայքերի պատրաստում, հավելվածների մշակում և բրենդի լուսանկարահանում Երևանում",
    // Slogan option 1 of 3 (see the review list for the others).
    subtitle: "Որտեղ կոդը զգում է, իսկ պատկերները խոսում են",
    primary: { label: "Տեսնել ծառայությունները", href: "#service" },
    secondary: { label: "Կապ հաստատել", href: "#contactus" },
    scroll: "Ոլորել",
    scrollAria: "Ոլորել՝ ավելին իմանալու համար",
  },
  about: {
    eyebrow: "Մեր մասին",
    heading: "Խելացի տեխնոլոգիաներ։ Ուժեղ բրենդներ։ Ավելի լավ բիզնես։",
    accent: "Ավելի լավ բիզնես։",
    // Paragraphs are separated by a blank line. The 17+ years are the founder's software engineering experience, not the age of the studio.
    body: "Nofeh Code Studio-ն տեխնոլոգիական և ստեղծագործական ստուդիա է Երևանում՝ Հայաստանում, որը միավորում է ծրագրային ինժեներիան, լուսանկարչությունը և թվային մարքեթինգը՝ բիզնեսների աճին օգնելու համար։\n\nՊատվերով կայքերից և բջջային հավելվածներից մինչև ERP ինտեգրացիաներ, արհեստական բանականությամբ աշխատող ավտոմատացում և բիզնես կառավարման համակարգեր՝ մենք լուծումներ ենք ստեղծում իրական բիզնես կարիքների հիման վրա։\n\nՄեր հիմնադրի՝ ծրագրային ինժեներիայի ավելի քան 17 տարվա փորձը համադրելով ստեղծագործական հմտությունների և մարքեթինգային ռազմավարության հետ՝ մենք օգնում ենք բիզնեսներին պարզեցնել գործընթացները, ամրապնդել իրենց բրենդը և կապ հաստատել հաճախորդների հետ։",
    closing: "Հիմնված ենք Հայաստանում։ Աշխատում ենք միջազգայնորեն։ Կենտրոնացած ենք ձեր բիզնեսի վրա։",
    slogan: ["BUILD.", "CAPTURE.", "GROW."],
    image: HOME.about.image,
    imageAlt: "Մեծ պատուհաններով և բույսերով լուսավոր գրասենյակում պլանշետ բռնած կին",
  },
  services: {
    eyebrow: "Ինչ ենք անում",
    heading: "Մեր ծառայությունները",
    startProject: "Սկսել նախագիծը",
    cards: [
      {
        img: HOME.services.cards[0].img,
        alt: "Նոթբուքի և հեռախոսի վրա ցուցադրված կայքի և բջջային հավելվածի նախագիծ",
        title: "Կայքերի պատրաստում և հավելվածների մշակում",
        description:
          "Անհատական կայքեր, բջջային հավելվածներ և բիզնես համակարգեր, որոնք արագ են բացվում, աշխատում են ցանկացած հեռախոսով և հաճախորդներ են բերում։",
        href: HOME.services.cards[0].href,
      },
      {
        img: HOME.services.cards[1].img,
        alt: "Nofeh Code Studio-ի բրենդի լուսանկարահանում Երևանում",
        title: "Բրենդի լուսանկարահանում",
        description:
          "Ձեր բրենդի, ապրանքների, ուտեստների, անշարժ գույքի և միջոցառումների մասնագիտական լուսանկարներ, որոնք վստահություն են ստեղծում և օգնում են վաճառել։",
        href: HOME.services.cards[1].href,
      },
      {
        img: HOME.services.cards[2].img,
        alt: "Գրառումներով և գծապատկերներով մարքեթինգային ռազմավարության պլանավորման հանդիպում",
        title: "Մարքեթինգային ռազմավարություն",
        description:
          "Լսարանի հետազոտություն, դիրքավորում և ալիքների պլաններ, որպեսզի ձեր մարքեթինգը հստակ նպատակ ունենա։",
        href: HOME.services.cards[2].href,
      },
    ],
    photographyLinks: {
      heading: "Լուսանկարահանման մասնագիտացումներ",
      items: [
        { href: HOME.services.photographyLinks.items[0].href, label: "Ապրանքների լուսանկարահանում" },
        { href: HOME.services.photographyLinks.items[1].href, label: "Անշարժ գույքի և ինտերիերի լուսանկարահանում" },
        { href: HOME.services.photographyLinks.items[2].href, label: "Միջոցառումների լուսանկարահանում" },
      ],
    },
  },
  stats: [
    { to: HOME.stats[0].to, suffix: HOME.stats[0].suffix, label: "Գործող հաճախորդների կայքեր" },
    { to: HOME.stats[1].to, suffix: HOME.stats[1].suffix, label: "Հիմնական ուղղություններ" },
    { to: HOME.stats[2].to, suffix: HOME.stats[2].suffix, label: "Լուսանկարահանման մասնագիտացումներ" },
  ],
  contact: {
    eyebrow: "Կապ",
    h2: { before: "Կապվեք ", accent: "մեզ հետ" },
    emailCta: "Գրել մեզ էլ. փոստով",
    labels: { phone: "Հեռախոս", email: "Էլ. փոստ", hours: "Աշխատանքային ժամեր", follow: "Հետևեք մեզ" },
    hours: { display: "Երկուշաբթի – Ուրբաթ՝ 8:00 – 19:00", closed: "Շաբաթ և կիրակի՝ փակ է" },
    paragraphs: [
      "Պլանավորո՞ւմ եք լուսանկարահանում, նոր կայք կամ հավելված, թե՞ մարքեթինգային ռազմավարություն։ Պատմեք մեզ ձեր բիզնեսի և նպատակների մասին։ Մենք կպատասխանենք՝ նշելով հստակ հաջորդ քայլերը։",
      "Այցելեք մեր ստուդիա Երևանում, զանգահարեք կամ գրեք մեզ։ Աշխատում ենք երկուշաբթիից ուրբաթ՝ անգլերեն, հայերեն և պարսկերեն։",
    ],
  },
};
