'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { company, requestHref } from '@/content/site'
import { type Locale, localePath, splitLocale } from '@/i18n/config'

/** Sticky bottom bar on phones: call + request (brief: phone directly tappable on mobile). */
export function MobileActionBar({
  lang,
  labels,
}: {
  lang: Locale
  labels: { call: string; requestCare: string; apply: string }
}) {
  const { path } = splitLocale(usePathname())
  // On the careers page the main action is applying, not requesting care
  const isCareer = path.startsWith('/karriere')
  return (
    <div className="mobile-bar">
      {company.phoneHref ? (
        <a className="btn btn-secondary" href={`tel:${company.phoneHref}`}>
          {labels.call}
        </a>
      ) : null}
      <Link
        className="btn btn-primary"
        href={isCareer ? '#bewerbung' : localePath(lang, requestHref(path))}
      >
        {isCareer ? labels.apply : labels.requestCare}
      </Link>
    </div>
  )
}
