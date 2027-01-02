import type { MetadataRoute } from "next";
import { towns } from "@/lib/serviceArea";
import { siteUrl, townPath, townPathEs } from "@/lib/seo";
import { carServices, roadsidePath, servicePath } from "@/lib/services";
import { townContentEs } from "@/lib/townContentEs";

export default function sitemap(): MetadataRoute.Sitemap {
  // Date the page content last changed. Update when copy or prices change.
  const now = new Date("2026-12-29");
  const contactAdded = new Date("2026-12-27");
  const costAdded = new Date("2027-01-02"); // BMW and Mercedes cost sections
  const costPages = [servicePath("bmw-oil-change"), servicePath("mercedes-oil-change")];
  const unchanged = new Date("2026-12-24"); // Spanish home, booking and legal pages
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/es`, lastModified: unchanged, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/book`, lastModified: unchanged, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/es/reservar`, lastModified: unchanged, changeFrequency: "monthly", priority: 0.8 },
    ...towns
      .filter((t) => townContentEs[t.name])
      .map((t) => ({
        url: `${siteUrl}${townPathEs(t.name)}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    { url: `${siteUrl}/mobile-oil-change`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...towns.map((t) => ({
      url: `${siteUrl}${townPath(t.name)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["/pricing", "/about", ...carServices.map((s) => servicePath(s.slug)), roadsidePath].map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: costPages.includes(path) ? costAdded : now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${siteUrl}/contact`, lastModified: contactAdded, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteUrl}/terms`, lastModified: unchanged, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/privacy`, lastModified: unchanged, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/cancellation-policy`, lastModified: unchanged, changeFrequency: "yearly", priority: 0.2 },
  ];
}
