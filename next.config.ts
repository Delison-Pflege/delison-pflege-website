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
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
