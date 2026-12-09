import type { MetadataRoute } from 'next'

import { isProduction, siteUrl } from '@/content/site'

/**
 * robots.txt – live site: crawlable, with sitemap.
 * Staging/test environment: everything disallowed (brief section 10: "keine Indexierung der Testseite").
 */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
