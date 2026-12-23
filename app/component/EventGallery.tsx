"use client";

import { GalleryImage } from "@/app/models/galleryimage";
import ImageMasonryGallery from "./galleryimage";
import { useState } from "react";
import { withLang, type SiteLang } from "../lib/lang";
import { BACK_LABEL, GALLERY_UI } from "../content/photoui";

// Extend GalleryImage to include category
interface CategorizedGalleryImage extends GalleryImage {
  category: string;
}

export default function EventGallery({ images: eventImages, lang = "en" }: { images: CategorizedGalleryImage[]; lang?: SiteLang }) {
  const ui = GALLERY_UI[lang];
  // Filter keys stay English (they come from the gallery data); only the visible label is translated.
  const categories = ["All", ...Array.from(new Set(eventImages.map((img) => img.category)))];
  const label = (c: string) => (c === "All" ? ui.all : ui.categories[c] ?? c);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Filter images based on selected category
  const filteredImages =
    selectedCategory === "All"
      ? eventImages
      : eventImages.filter((img) => img.category === selectedCategory);

  return (
    <ImageMasonryGallery
      lang={lang}
      images={filteredImages}
      backHref={withLang(lang, "/photography")}
      backLabel={BACK_LABEL[lang]}
    >
      <div className="fx-rise !flex -mx-4 mb-8 snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0" style={{ animationDelay: "850ms" }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
            className={`min-h-11 shrink-0 snap-start rounded-full px-5 py-2 active:scale-95 text-sm font-medium transition-[transform,opacity,background-color,border-color,color,box-shadow,width,max-height,filter] duration-300 ${
              selectedCategory === category
                ? "bg-[#209EBB] text-[#04141c] shadow-lg shadow-[#209EBB]/30"
                : "glass text-slate-200 hover:border-[#209EBB]/60 hover:text-white"
            }`}
          >
            {label(category)}
          </button>
        ))}
      </div>
    </ImageMasonryGallery>
  );
}
