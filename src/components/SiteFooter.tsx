import Link from 'next/link'

import { company, services } from '@/content/site'
import { type Locale, localePath } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

import { Logo } from './Logo'
import { Confirmed } from './Placeholder'

export function SiteFooter({ lang, t }: { lang: Locale; t: Dictionary }) {
  const { street, postalCode, city } = company.address
  const L = (href: string) => localePath(lang, href)

  const serviceLinks = [
    ...services.map((s) => ({ label: t.services[s.key].label, href: s.href })),
    { label: t.nav.partners, href: '/kooperationspartner/' },
  ]
  const companyLinks = [
    { label: t.nav.about, href: '/ueber-uns/' },
    { label: t.nav.career, href: '/karriere/' },
    { label: t.nav.contact, href: '/kontakt/' },
  ]
  const legalLinks = [
    { label: t.nav.imprint, href: '/impressum/' },
    { label: t.nav.privacy, href: '/datenschutz/' },
  ]

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo
            lang={lang}
            label={t.ui.logoLabel}
            subline={t.ui.logoSublineFooter}
            variant="inverse"
          />
          <p className="footer-claim">
            {t.claim}
            <br />
            {t.footerTagline}
          </p>
        </div>
        <nav aria-labelledby="f-leistungen">
          <h2 id="f-leistungen">{t.ui.footerServices}</h2>
          <ul>
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link href={L(l.href)}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="f-delison">
          <h2 id="f-delison">{t.ui.footerCompany}</h2>
          <ul>
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={L(l.href)}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>{t.ui.footerContact}</h2>
          <address>
            <ul>
              <li>
                {company.name}
                <br />
                <Confirmed value={street} label="Anschrift">
                  {street}
                  <br />
                  {postalCode} {city}
                </Confirmed>
              </li>
              <li>
                <Confirmed value={company.phone} label="Telefon">
                  <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
                </Confirmed>
              </li>
              <li>
                <Confirmed value={company.email} label="E-Mail">
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </Confirmed>
              </li>
            </ul>
          </address>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <nav aria-label={t.ui.footerLegal}>
          {legalLinks.map((l, i) => (
            <span key={l.href}>
              {i > 0 && ' · '}
              <Link href={L(l.href)}>{l.label}</Link>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  )
}
