import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://rpragya.github.io", changeFrequency: "monthly", priority: 1 },
    ...projects.map(project => ({ url: `https://rpragya.github.io/work/${project.slug}/`, changeFrequency: "monthly" as const, priority: .8 })),
  ];
}
export const dynamic = "force-static";
