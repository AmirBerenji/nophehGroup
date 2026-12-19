import type { Metadata } from "next";
import BannerMainPage from "../component/banner";
import Description from "../component/description";
import Card from "../component/card";
import ContactUs from "../component/contactus";
import { buildMetadata } from "../lib/seo";
import { HOME } from "../content/home";

export const metadata: Metadata = buildMetadata({ path: HOME.path, ...HOME.seo });

export default function Home() {
  return (
    <>
      <BannerMainPage />
      <Description />
      <Card />
      <ContactUs />
    </>
  );
}
