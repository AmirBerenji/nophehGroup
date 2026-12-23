import { withLang, type SiteLang } from "../lib/lang";
import { PHOTO_STRIP_TEXT } from "./photoui";

/** Portfolio highlights shown as a swipe strip in the hero of every photography page (phones/tablets). */
export const PHOTO_STRIP = photoStrip("en");

export function photoStrip(lang: SiteLang) {
  const t = PHOTO_STRIP_TEXT[lang];
  return [
    { href: withLang(lang, "/photography/product"), label: t.product.label, src: "/assets/product.jpg", alt: t.product.alt },
    { href: withLang(lang, "/photography/property"), label: t.property.label, src: "/assets/property.jpg", alt: t.property.alt },
    { href: withLang(lang, "/photography/event"), label: t.event.label, src: "/assets/events.jpg", alt: t.event.alt },
  ];
}
