import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
]

const nextConfig: NextConfig = {
  // Live site (Render, see render.yaml): self-contained server in .next/standalone.
  // On Netlify (staging) the Netlify adapter packages the app itself, so leave it unset there.
  output: process.env.NETLIFY ? undefined : 'standalone',
  // Brief section 02: URLs end with a slash (/intensivpflege/)
  trailingSlash: true,
  poweredByHeader: false,
  // A stray package-lock.json in the home folder would otherwise be taken as the workspace root
  turbopack: { root: projectRoot },
  outputFileTracingRoot: projectRoot,
  // The live server has 512 MB. AVIF encoding of several photos at once peaked at ~690 MB and
  // made Render restart the server (502s). WebP is far lighter, and the source photos are only
  // 1800 px wide, so sizes above 1920 would just re-encode the same pixels.
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 2678400, // 31 days – the photos never change under the same name
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
