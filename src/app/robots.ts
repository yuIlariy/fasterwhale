import type { MetadataRoute } from "next"

import { site } from "@/content/site"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // AI agents and search crawlers, named so their access is unambiguous
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "ClaudeBot",
          "Claude-User",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "Meta-ExternalAgent",
        ],
        allow: "/",
      },
      // everyone else
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  }
}
