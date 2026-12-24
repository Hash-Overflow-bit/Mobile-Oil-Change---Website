import type { MetadataRoute } from "next";
import { towns } from "@/lib/serviceArea";
import { siteUrl, townPath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Date the page content last changed. Update when copy or prices change.
  const now = new Date("2026-12-24");
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/es`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/book`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/mobile-oil-change`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...towns.map((t) => ({
      url: `${siteUrl}${townPath(t.name)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/cancellation-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
