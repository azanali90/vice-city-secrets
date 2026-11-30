import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { CATEGORIES, SITE } from "@/lib/site";
import { PAGES } from "@/lib/pages";
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "daily", priority: 1 }, { url: u("/articles"), changeFrequency: "daily", priority: 0.8 },
    ...CATEGORIES.map((c) => ({ url: u(`/category/${c.slug}`), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: u(`/articles/${a.slug}`), lastModified: a.date, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...Object.keys(PAGES).map((p) => ({ url: u(`/${p}`), changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
