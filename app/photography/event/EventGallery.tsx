"use client";

import { GalleryImage } from "@/app/models/galleryimage";
import ImageMasonryGallery from "../../component/galleryimage";
import { useState } from "react";

// Extend GalleryImage to include category
interface CategorizedGalleryImage extends GalleryImage {
  category: string;
}

// Get unique categories


export default function EventGallery({ images: eventImages }: { images: CategorizedGalleryImage[] }) {
  const categories = ["All", ...Array.from(new Set(eventImages.map((img) => img.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Filter images based on selected category
  const filteredImages =
    selectedCategory === "All"
      ? eventImages
      : eventImages.filter((img) => img.category === selectedCategory);

  return (
    <ImageMasonryGallery
      images={filteredImages}
      title="Events Photography"
      subtitle="Candid, high-energy coverage that captures the moments that matter."
      backHref="/photography"
      backLabel="Back to Photography"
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
            {category}
          </button>
        ))}
      </div>
    </ImageMasonryGallery>
  );
}
