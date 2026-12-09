import type { Metadata } from 'next'

import { NotFoundContent, type NotFoundTexts } from '@/components/NotFoundContent'
import { services } from '@/content/site'
import { type Locale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

export const metadata: Metadata = {
  title: 'Seite nicht gefunden · Page not found',
  // Explicit, so it overrides the layout's "index, follow" on the live site
  robots: { index: false, follow: true },
}

/** Helpful 404 page (brief section 11): explains, then offers the most useful ways on. */
export default function NotFound() {
  // A small text set per language; the browser picks the one matching the address.
  const texts = Object.fromEntries(
    locales.map((l) => {
      const t = getDictionary(l)
      const x: NotFoundTexts = {
        eyebrow: t.notFound.eyebrow,
        title: t.notFound.title,
        text: t.notFound.text,
        home: t.notFound.home,
        career: t.nav.career,
        contact: t.nav.contact,
        requestCare: t.ui.requestCare,
        services: services.map((s) => t.services[s.key].label),
      }
      return [l, x]
    }),
  ) as Record<Locale, NotFoundTexts>

  return <NotFoundContent texts={texts} />
}
