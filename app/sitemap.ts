import type { MetadataRoute } from "next";
import { absoluteUrl, allowIndexing } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) return [];
  return ["/", "/menu", "/gallery", "/explore", "/visit", "/privacy", "/terms", "/credits"].map((path) => ({
    url: absoluteUrl(path),
  }));
}
