import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about/", "/research/", "/projects/", "/blog/", "/life/", "/football/", "/contact/"];
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}` })),
    ...getAllPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date })),
  ];
}
