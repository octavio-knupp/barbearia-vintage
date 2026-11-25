import type { MetadataRoute } from "next";
import { getSiteOrigin, SITE_PATHS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin) return [];

  return SITE_PATHS.map((path) => ({ url: new URL(path, origin).href }));
}
