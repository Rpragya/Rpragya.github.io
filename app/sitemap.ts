import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://rpragya.github.io", changeFrequency: "monthly", priority: 1 }];
}
export const dynamic = "force-static";
