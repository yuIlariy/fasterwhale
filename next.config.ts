import type { NextConfig } from "next"

// Static export: `npm run build` writes a self-contained site to /out that any static host can serve.
// The site's address, for the canonical link, the sitemap and the social image. Set NEXT_PUBLIC_SITE_URL
// (see .env.example); the fallback is the production domain.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fasterwhale.com"

const nextConfig: NextConfig = {
  output: "export",
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
  images: { unoptimized: true },
  // `npm run dev -- --hostname 0.0.0.0` and open the page from a phone on the same Wi-Fi:
  // the dev server only serves its scripts to hosts listed here (development only).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  // no floating dev badge over the page while checking it on a phone
  devIndicators: false,
}

export default nextConfig
