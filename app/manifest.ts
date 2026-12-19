import type { MetadataRoute } from "next";
import { SITE } from "./config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.brand,
    description: "Web design, app development, brand photography and marketing in Yerevan, Armenia.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    theme_color: SITE.themeColor,
    background_color: SITE.themeColor,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
