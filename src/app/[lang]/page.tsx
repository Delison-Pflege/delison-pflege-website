import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { AreaIllustration } from '@/components/AreaIllustration'
import { ContactDetails } from '@/components/ContactDetails'
import { Icon } from '@/components/Icon'
import { RequestForm } from '@/components/RequestForm'
import { ServiceCards } from '@/components/ServiceSections'
import {
  company,
  jobProfiles,
  serviceDetails,
  serviceDistricts,
  services,
  siteUrl,
} from '@/content/site'
import { type Locale, localePath } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { requestFormTexts } from '@/i18n/form-texts'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  return pageMetadata(lang, '/', { title: t.meta.siteTitle, description: t.meta.siteDescription })
}

/** Structured data – only confirmed facts (brief section 11). Empty values are left out. */
function OrganizationJsonLd({ lang, t }: { lang: Locale; t: Dictionary }) {
  const { street, postalCode, city } = company.address
  const data = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${siteUrl}/#organization`,
    name: company.name,
    alternateName: 'DELISON Pflegedienst',
    description: t.meta.siteDescription,
    url: `${siteUrl}${localePath(lang, '/')}`,
    logo: `${siteUrl}/brand/delison-logo.png`,
    image: `${siteUrl}/brand/delison-logo.png`,
    // Local SEO: the districts DELISON serves (update request 2026-12-12) plus Berlin as a whole
    areaServed: [
      { '@type': 'City', name: 'Berlin' },
      ...serviceDistricts.map((name) => ({
        '@type': 'AdministrativeArea',
        name: `${name}, Berlin`,
      })),
    ],
    // The three services, named as on their pages
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.nav.services,
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: t.services[s.key].label,
          url: `${siteUrl}${localePath(lang, s.href)}`,
        },
      })),
    },
    ...(company.phoneHref && { telephone: company.phoneHref }),
    ...(company.email && { email: company.email }),
    ...(street &&
      postalCode && {
        address: {
          '@type': 'PostalAddress',
          streetAddress: street,
          postalCode,
          addressLocality: city,
          addressCountry: 'DE',
        },
      }),
  }
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output from static content only – safe to inline
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export default async function HomePage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.home
  const L = (href: string) => localePath(lang, href)

  return (
    <>
      <OrganizationJsonLd lang={lang} t={t} />

      {/* HERO */}
      <section className="hero" aria-labelledby="h-hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1 id="h-hero">{c.hero.title}</h1>
            <p className="lead">{c.hero.text}</p>
            <div className="actions">
              <Link className="btn btn-primary" href="#kontakt">
                {t.ui.requestCare}
                <Icon name="arrow" />
              </Link>
              <Link className="btn btn-secondary" href={L('/karriere/')}>
                {t.ui.apply}
              </Link>
            </div>
            <ul className="hero-meta" aria-label={t.ui.servicesListLabel}>
              {services.map((s) => (
                <li key={s.href}>
                  <Icon name={s.icon} />
                  {t.services[s.key].label}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-media">
            <div className="hero-accent" aria-hidden="true" />
            {/* Interim stock photo (Unsplash License) – replace with DELISON's own photo later */}
            <div className="hero-photo">
              <Image
                src="/photos/pflege-zuhause.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 900px) 100vw, 560px"
              />
            </div>
            <div className="hero-badge">
              <span className="dot">
                <Icon name="user" />
              </span>
              <div>
                <b>{c.hero.badge.title}</b>
                <span>{c.hero.badge.text}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEISTUNGEN */}
      <section className="section" id="leistungen" aria-labelledby="h-leistungen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.services.eyebrow}</p>
            <h2 id="h-leistungen">{c.services.title}</h2>
          </div>
          <ServiceCards lang={lang} t={t} />

          {/* All six services as on the DELISON flier */}
          <div className="detail-head">
            <h3 id="h-leistungen-detail">{c.services.detailTitle}</h3>
            <p>{c.services.detailText}</p>
          </div>
          <ul className="detail-grid" aria-labelledby="h-leistungen-detail">
            {serviceDetails.map((d) => {
              const text = t.serviceDetails[d.key]
              const href = d.href === '/kontakt/#anfrage' ? '#kontakt' : L(d.href)
              return (
                <li key={d.key}>
                  <span className="detail-icon">
                    <Icon name={d.icon} />
                  </span>
                  <div>
                    <h4>
                      <Link href={href}>{text.title}</Link>
                    </h4>
                    <p>{text.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* FÜR KLINIKEN & PARTNER – placed high up: these partnerships matter most to DELISON */}
      <section className="section partners-band" aria-labelledby="h-partner">
        <div className="container split-even">
          <div>
            <p className="eyebrow">{t.pages.kooperationspartner.hero.eyebrow}</p>
            <h2 id="h-partner">{t.pages.kooperationspartner.hero.title}</h2>
            <p className="lead">{t.pages.kooperationspartner.hero.text}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={L('/kooperationspartner/#anfrage')}>
                {t.pages.kooperationspartner.hero.cta}
                <Icon name="arrow" />
              </Link>
              <Link className="btn btn-secondary" href={L('/kooperationspartner/')}>
                {t.ui.learnMore}
              </Link>
            </div>
          </div>
          <ul className="partner-grid partner-grid-2">
            {t.pages.kooperationspartner.partners.items.map((p) => (
              <li key={p.label}>
                <span className="ic">
                  <Icon name={p.icon} />
                </span>
                {p.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WERTE */}
      <section className="section values" aria-labelledby="h-werte">
        <div className="container split">
          <div>
            <p className="eyebrow">{c.values.eyebrow}</p>
            <h2 id="h-werte">{c.values.title}</h2>
            <p className="lead">{c.values.text}</p>
            <Link className="link-arrow" href={L('/ueber-uns/')}>
              {c.values.more}
              <Icon name="arrow" />
            </Link>
          </div>
          <ul className="value-list">
            {c.values.items.map((item) => (
              <li className="value" key={item.title}>
                <Icon name={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABLAUF */}
      <section className="section" aria-labelledby="h-ablauf">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.steps.eyebrow}</p>
            <h2 id="h-ablauf">{c.steps.title}</h2>
          </div>
          <ol className="steps">
            {c.steps.items.map((step, i) => (
              <li className="step" key={step.title}>
                <div className="step-num" aria-hidden="true">
                  {i + 1}
                </div>
                <h3>
                  <span className="visually-hidden">
                    {t.ui.step} {i + 1}:{' '}
                  </span>
                  {step.title}
                </h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="callout">{c.steps.note}</p>
        </div>
      </section>

      {/* VERSORGUNGSGEBIET */}
      <section className="section area" aria-labelledby="h-gebiet">
        <div className="container split-even">
          <div>
            <p className="eyebrow">{c.area.eyebrow}</p>
            <h2 id="h-gebiet">{c.area.title}</h2>
            <p className="lead">{c.area.text}</p>
            <ul className="chips" aria-label={t.ui.districtsLabel}>
              {t.serviceAreas.map((a) => (
                <li key={a}>
                  <Icon name="pin" />
                  {a}
                </li>
              ))}
            </ul>
            <Link className="btn btn-secondary" href="#kontakt">
              {c.area.cta}
            </Link>
          </div>
          <AreaIllustration
            caption={c.area.caption}
            label={t.areaMap.label}
            neukoelln={t.areaMap.neukoelln}
          />
        </div>
      </section>

      {/* KARRIERE */}
      <section className="section career" id="karriere" aria-labelledby="h-karriere">
        <div className="container split-even">
          <div>
            <p className="eyebrow">{c.career.eyebrow}</p>
            <h2 id="h-karriere">{c.career.title}</h2>
            <p className="lead">{c.career.text}</p>
            <p>{c.career.note}</p>
            <div className="actions" style={{ marginTop: '1.75rem' }}>
              <Link className="btn btn-light" href={L('/karriere/')}>
                {t.ui.apply}
                <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <ul className="roles" aria-label={t.ui.jobProfilesLabel}>
            {jobProfiles.map((job) => (
              <li key={job.id}>
                <Link href={`${L('/karriere/')}?bereich=${job.id}#bewerbung`}>
                  <span>
                    <b>{t.jobs[job.key].title}</b>
                    <span>{t.jobs[job.key].area}</span>
                  </span>
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* KONTAKT */}
      <section className="section" id="kontakt" aria-labelledby="h-kontakt">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">{c.contact.eyebrow}</p>
            <h2 id="h-kontakt">{c.contact.title}</h2>
            <p className="lead">{c.contact.text}</p>
            <ContactDetails labels={t.ui.contact} />
            <p className="emergency" role="note">
              <Icon name="alert" />
              <span>{t.ui.emergency}</span>
            </p>
          </div>

          <RequestForm lang={lang} texts={requestFormTexts(t)} />
        </div>
      </section>
    </>
  )
}
