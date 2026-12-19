import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { ROUTES, absUrl } from "./config/site";

/** Content files that feed each page, so an edit to the copy also bumps lastModified. */
const CONTENT: Record<string, string[]> = {
  "/": ["app/content/home.ts"],
  "/webdesign": ["app/content/webdesign.ts"],
  "/marketing": ["app/content/marketing.ts"],
  "/photography": ["app/content/photography.ts"],
  "/photography/product": ["app/content/product.ts"],
  "/photography/property": ["app/content/property.ts"],
  "/photography/event": ["app/content/event.ts"],
};

/** Last commit date of the page source, resolved at build time. Falls back to the build time. */
function lastModified(files: string[], fallback: Date): Date {
  try {
    const out = execSync(`git log -1 --format=%cI -- ${files.map((f) => `"${f}"`).join(" ")}`, {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    const d = new Date(out);
    return out && !Number.isNaN(d.getTime()) ? d : fallback;
  } catch {
    return fallback;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  return ROUTES.map((r) => ({
    url: absUrl(r.path), // identical to each page's canonical
    lastModified: lastModified([r.file, ...(CONTENT[r.path] ?? [])], built),
  }));
}
