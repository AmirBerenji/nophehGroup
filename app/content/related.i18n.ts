import { RELATED } from "./related";
import { withLang, type SiteLang } from "../lib/lang";

type Rel = { path: string; title: string; text: string };
type Texts = Record<keyof typeof RELATED, { title: string; text: string }>;

// TODO(owner): Armenian and Persian values are NOT reviewed by a native speaker.
const HY: Texts = {
  webdesign: { title: "Կայքերի պատրաստում և բջջային հավելվածների մշակում Երևանում", text: "Պատվերով կայքեր, բջջային հավելվածներ, պահեստի և CRM համակարգեր, AI և n8n ավտոմատացում։" },
  marketing: { title: "Մարքեթինգային ռազմավարության խորհրդատվություն", text: "Լսարանի ուսումնասիրություն, դիրքավորում և ալիքների ռազմավարություն ձեր բրենդի համար։" },
  photography: { title: "Բրենդի լուսանկարահանում Երևանում", text: "Բրենդի, ապրանքների, անշարժ գույքի և միջոցառումների լուսանկարահանում։" },
  product: { title: "Ապրանքների լուսանկարահանում", text: "Մաքուր, մանրամասներին կենտրոնացած ապրանքային պատկերներ խանութների և կատալոգների համար։" },
  property: { title: "Անշարժ գույքի և ինտերիերի լուսանկարահանում", text: "Բնակարանների, տների և ինտերիերների պայծառ ու ճշգրիտ լուսանկարներ։" },
  event: { title: "Միջոցառումների լուսանկարահանում", text: "Փառատոների, ցուցահանդեսների, կոնֆերանսների և արարողությունների բնական լուսաբանում։" },
};
const FA: Texts = {
  webdesign: { title: "طراحی سایت و اپلیکیشن موبایل در ایروان", text: "سایت اختصاصی، اپلیکیشن موبایل، سیستم انبار و CRM و اتوماسیون هوش مصنوعی و n8n." },
  marketing: { title: "مشاوره استراتژی بازاریابی", text: "پژوهش مخاطب، جایگاه‌یابی و استراتژی کانال‌ها برای برند شما." },
  photography: { title: "عکاسی برند در ایروان", text: "عکاسی برند، محصول، املاک و رویداد." },
  product: { title: "عکاسی محصول", text: "تصاویر تمیز و جزئی‌نگر از محصول برای فروشگاه‌ها و کاتالوگ‌ها." },
  property: { title: "عکاسی املاک و فضای داخلی", text: "عکس‌های روشن و دقیق از آپارتمان، خانه و فضاهای داخلی." },
  event: { title: "عکاسی مراسم و رویداد", text: "پوشش طبیعی جشنواره‌ها، نمایشگاه‌ها، کنفرانس‌ها و مراسم." },
};

/** The cross-link card for one service, in a language, with its path already prefixed for that language. */
export function relatedFor(lang: SiteLang, key: keyof typeof RELATED): Rel {
  const base = RELATED[key];
  if (lang === "en") return { path: base.path, title: base.title, text: base.text };
  const t = (lang === "hy" ? HY : FA)[key];
  return { path: withLang(lang, base.path), title: t.title, text: t.text };
}
