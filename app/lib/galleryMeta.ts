import path from "node:path";
import sharp from "sharp";
import type { GalleryImage } from "../models/galleryimage";

const cache = new Map<string, Pick<GalleryImage, "width" | "height" | "blurDataURL">>();

/** Reads real dimensions and a tiny blurred preview for each image in /public (server only). */
export async function withMeta<T extends { src: string; alt: string }>(
  items: T[]
): Promise<(T & Pick<GalleryImage, "width" | "height" | "blurDataURL">)[]> {
  return Promise.all(
    items.map(async (item) => {
      let meta = cache.get(item.src);
      if (!meta) {
        const file = path.join(process.cwd(), "public", item.src);
        const img = sharp(file);
        const m = await img.metadata();
        // EXIF orientations 5-8 are rotated a quarter turn when displayed
        const swap = (m.orientation ?? 1) >= 5;
        const width = (swap ? m.height : m.width) ?? 1200;
        const height = (swap ? m.width : m.height) ?? 800;
        const tiny = await sharp(file).rotate().resize(20).jpeg({ quality: 40 }).toBuffer();
        meta = {
          width,
          height,
          blurDataURL: `data:image/jpeg;base64,${tiny.toString("base64")}`,
        };
        cache.set(item.src, meta);
      }
      return { ...item, ...meta };
    })
  );
}

/** product1.jpg … productN.jpg */
export function numbered(folder: string, prefix: string, count: number, label: string) {
  return Array.from({ length: count }, (_, i) => ({
    src: `/assets/images/${folder}/${prefix}${i + 1}.jpg`,
    alt: `${label} photograph ${i + 1}`,
  }));
}
