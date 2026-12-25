import type { MetadataRoute } from "next";
import { SORROWS } from "@/lib/sorrows";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://seven-sorrows-rosary.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: [string, number][] = [
    ["/", 1],
    ["/pray", 0.95],
    ["/sorrows", 0.9],
    ["/pray-along", 0.8],
    ["/kibeho", 0.8],
    ["/videos", 0.7],
  ];
  return [
    ...routes.map(([path, priority]) => ({
      url: `${siteUrl}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...SORROWS.map((s) => ({
      url: `${siteUrl}/sorrows/${s.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
