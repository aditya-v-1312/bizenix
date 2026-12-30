import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/portfolio", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/web-development", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/ai-automation", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/business-analytics", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/branding", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/digital-marketing", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/growth-strategy", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/founder", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date();

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
