import type { MetadataRoute } from "next"

import { site } from "@/content/site"
import { paths } from "@/lib/routes"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}${paths.contact}`, changeFrequency: "monthly", priority: 0.8 },
  ]
}
