import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { ROUTES, absUrl } from "./config/site";
import { POSTS, postPath } from "./content/blog";
import { LANGS, PAGE_PATH, localPath, type PageKey } from "./content/i18n";
import { hreflangFor } from "./lib/i18n";
import { pageKeyForPath } from "./lib/lang";

/** Content files that feed each page, so an edit to the copy also bumps lastModified. */
const CONTENT: Record<string, string[]> = {
  "/": ["app/content/home.ts"],
  "/webdesign": ["app/content/webdesign.ts"],
  "/marketing": ["app/content/marketing.ts"],
  "/photography": ["app/content/photography.ts"],
  "/photography/product": ["app/content/product.ts"],
  "/photography/property": ["app/content/property.ts"],
  "/photography/event": ["app/content/event.ts"],
  "/pricing": ["app/content/pricing.data.ts", "app/content/pricing.ts"],
  "/about": ["app/content/info.ts"],
  "/contact": ["app/content/info.ts"],
  "/blog": ["app/content/blog.ts"],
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
  const pages = ROUTES.map((r) => {
    const key = pageKeyForPath(r.path);
    return {
      url: absUrl(r.path), // identical to each page's canonical
      lastModified: lastModified([r.file, ...(CONTENT[r.path] ?? [])], built),
      // translated pages list all language versions (the same set the page itself declares)
      ...(key ? { alternates: { languages: hreflangFor(key) } } : {}),
    };
  });
  const posts = POSTS.map((p) => ({
    url: absUrl(postPath(p.slug)),
    lastModified: new Date(p.updated ?? p.published),
  }));
  const localized = (Object.keys(PAGE_PATH) as PageKey[]).flatMap((k) =>
    LANGS.map((lang) => ({
      url: absUrl(localPath(lang, k)),
      lastModified: lastModified(["app/content/i18n.ts"], built),
      alternates: { languages: hreflangFor(k) },
    })),
  );
  return [...pages, ...posts, ...localized];
}
