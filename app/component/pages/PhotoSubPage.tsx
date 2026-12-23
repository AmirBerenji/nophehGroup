import ImageMasonryGallery from "../galleryimage";
import EventGallery from "../EventGallery";
import PhotoServicePage from "./PhotoServicePage";
import { withMeta } from "../../lib/galleryMeta";
import { SERVICES } from "../../content/services";
import { BACK_LABEL, PHOTO_CRUMB } from "../../content/photoui";
import { withLang, type SiteLang } from "../../lib/lang";

export type PhotoSubKey = "product" | "property" | "event";

/** /photography/product, /photography/property and /photography/event in one language. Image sizes are read on the server. */
export default async function PhotoSubPage({ lang, pageKey }: { lang: SiteLang; pageKey: PhotoSubKey }) {
  const content = SERVICES[pageKey]![lang];
  const crumb = PHOTO_CRUMB[lang][pageKey];

  if (pageKey === "event") {
    const images = await withMeta((content.gallery ?? []).map((g) => ({ src: g.src, alt: g.alt, category: g.category ?? "Event" })));
    return <PhotoServicePage lang={lang} content={content} crumb={crumb} gallery={<EventGallery lang={lang} images={images} />} />;
  }

  const images = await withMeta(content.gallery ?? []);
  return (
    <PhotoServicePage
      lang={lang}
      content={content}
      crumb={crumb}
      gallery={<ImageMasonryGallery lang={lang} images={images} backHref={withLang(lang, "/photography")} backLabel={BACK_LABEL[lang]} />}
    />
  );
}
