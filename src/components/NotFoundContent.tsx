'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { company, services } from '@/content/site'
import { type Locale, localePath, splitLocale } from '@/i18n/config'

import { Icon } from './Icon'

export type NotFoundTexts = {
  eyebrow: string
  title: string
  text: string
  home: string
  career: string
  contact: string
  requestCare: string
  services: string[]
}

/**
 * 404 content in the visitor's language, picked from the address in the browser.
 * (Reading the language on the server would make every page dynamic instead of pre-built.)
 */
export function NotFoundContent({ texts }: { texts: Record<Locale, NotFoundTexts> }) {
  const { locale } = splitLocale(usePathname())
  const x = texts[locale]
  const L = (href: string) => localePath(locale, href)

  return (
    <section className="section not-found" aria-labelledby="nf-title">
      <div className="container narrow">
        <p className="eyebrow">{x.eyebrow}</p>
        <h1 id="nf-title">{x.title}</h1>
        <p className="lead">{x.text}</p>

        <ul className="nf-links">
          <li>
            <Link href={L('/')}>
              <Icon name="arrow" />
              {x.home}
            </Link>
          </li>
          {services.map((s, i) => (
            <li key={s.href}>
              <Link href={L(s.href)}>
                <Icon name={s.icon} />
                {x.services[i]}
              </Link>
            </li>
          ))}
          <li>
            <Link href={L('/karriere/')}>
              <Icon name="users" />
              {x.career}
            </Link>
          </li>
          <li>
            <Link href={L('/kontakt/')}>
              <Icon name="mail" />
              {x.contact}
            </Link>
          </li>
        </ul>

        <div className="actions">
          <Link className="btn btn-primary" href={L('/kontakt/#anfrage')}>
            {x.requestCare}
            <Icon name="arrow" />
          </Link>
          {company.phoneHref && (
            <a className="btn btn-secondary" href={`tel:${company.phoneHref}`}>
              <Icon name="phone" />
              {company.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
