import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, SITE_URL).toString();
  const fixed = ["/", "/reviews", "/compare", "/guides", "/chairs", "/how-we-test", "/about", "/disclosure"].map((p) => ({ url: u(p) }));
  const posts = (
    [
      ["reviews", "/reviews"],
      ["comparisons", "/compare"],
      ["guides", "/guides"],
    ] as const
  ).flatMap(([type, base]) => getAllPosts(type).map((p) => ({ url: u(`${base}/${p.slug}`), lastModified: p.meta.updatedAt })));
  return [...fixed, ...posts];
}
