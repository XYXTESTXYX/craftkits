import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";

// Routes rendered by the app router that should appear in the sitemap.
const routes = [
  "",
  "/license",
  "/support",
  "/terms",
  "/privacy",
  "/refund-policy",
  "/dmca",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
