import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { FREELANCE_PROJECTS } from "@/components/sections/freelance-work-section";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/freelance`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...FREELANCE_PROJECTS.map((project) => ({
      url: `${SITE_URL}/freelance/${project.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
