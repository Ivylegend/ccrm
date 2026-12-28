import type { MetadataRoute } from "next";
import { featuredResources } from "@/constants";
import { programPath, programs } from "@/constants/programs";
import { getNews } from "@/lib/news";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/programs", "/resources", "/news", "/gallery", "/newsletter", "/contact", "/donate"];
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...programs.map((program) => ({ url: siteUrl + programPath(program) })),
    ...featuredResources.map(({ slug }) => ({ url: `${siteUrl}/resources/${slug}` })),
    ...getNews().map(({ slug, date }) => ({ url: `${siteUrl}/news/${slug}`, lastModified: date })),
  ];
}
