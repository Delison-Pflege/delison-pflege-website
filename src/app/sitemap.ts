import type { MetadataRoute } from 'next'

import { indexablePaths, siteUrl } from '@/content/site'
import { localeMeta, localePath, locales } from '@/i18n/config'

/**
 * XML sitemap (brief section 11): every indexable page in every language, each entry listing
 * its language versions (hreflang). Impressum and Datenschutz are noindex and left out.
 * New pages: add them to `indexablePaths` in src/content/site.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.flatMap((path) => {
    const languages: Record<string, string> = Object.fromEntries(
      locales.map((l) => [localeMeta[l].hreflang, `${siteUrl}${localePath(l, path)}`]),
    )
    languages['x-default'] = `${siteUrl}${path}`
    return locales.map((l) => ({
      url: `${siteUrl}${localePath(l, path)}`,
      alternates: { languages },
    }))
  })
}
