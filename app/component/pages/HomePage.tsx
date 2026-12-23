import BannerMainPage from "../banner";
import Description from "../description";
import Card from "../card";
import ContactUs from "../contactus";
import type { SiteLang } from "../../lib/lang";

/** The home page in one language. English, Armenian and Persian all render the same four sections. */
export default function HomePage({ lang }: { lang: SiteLang }) {
  return (
    <>
      <BannerMainPage lang={lang} />
      <Description lang={lang} />
      <Card lang={lang} />
      <ContactUs lang={lang} />
    </>
  );
}
