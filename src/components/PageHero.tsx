import Link from 'next/link'

import { siteUrl } from '@/content/site'
import { type Locale, localePath } from '@/i18n/config'

import { Icon } from './Icon'

/** `href` is the unprefixed path; it is localised here. */
export type Crumb = { label: string; href: string }

/** Visible breadcrumb + BreadcrumbList structured data. The last crumb is the current page. */
export function Breadcrumb({
  lang,
  homeLabel,
  ariaLabel,
  items,
}: {
  lang: Locale
  homeLabel: string
  ariaLabel: string
  items: Crumb[]
}) {
  const all = [{ label: homeLabel, href: '/' }, ...items].map((c) => ({
    ...c,
    href: localePath(lang, c.href),
  }))
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: `${siteUrl}${c.href}`,
    })),
  }
  return (
    <>
      <nav className="breadcrumb" aria-label={ariaLabel}>
        <ol>
          {all.map((c, i) => (
            <li key={c.href}>
              {i < all.length - 1 ? (
                <>
                  <Link href={c.href}>{c.label}</Link>
                  <Icon name="chev" className="sep" />
                </>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  )
}

/** Header block for inner pages: breadcrumb, eyebrow, H1, lead, actions, optional aside. */
export function PageHero({
  lang,
  homeLabel,
  breadcrumbLabel,
  crumbs,
  eyebrow,
  title,
  text,
  actions,
  aside,
}: {
  lang: Locale
  homeLabel: string
  breadcrumbLabel: string
  crumbs: Crumb[]
  eyebrow: string
  title: string
  text: string
  actions?: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="container">
        <Breadcrumb lang={lang} homeLabel={homeLabel} ariaLabel={breadcrumbLabel} items={crumbs} />
        <div className={aside ? 'page-hero-grid' : undefined}>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 id="page-title">{title}</h1>
            <p className="lead">{text}</p>
            {actions && <div className="actions">{actions}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  )
}
