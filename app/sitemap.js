import { getAllSitemapEntries, site } from "@/lib/site-data";

export default function sitemap() {
  return getAllSitemapEntries().map((entry) => ({
    url: new URL(entry.url, site.url).toString(),
    lastModified: entry.lastModified,
    changeFrequency: entry.url.startsWith("/product/") ? "monthly" : "weekly",
    priority: entry.url === "/" ? 1 : entry.url.startsWith("/product/") ? 0.75 : 0.8
  }));
}
