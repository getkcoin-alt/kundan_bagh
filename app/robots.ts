import type { MetadataRoute } from "next";
import { absoluteUrl, allowIndexing } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Let a crawler see the noindex meta directive. Hosting access protects previews.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ...(allowIndexing ? { sitemap: absoluteUrl("/sitemap.xml") } : {}),
  };
}
