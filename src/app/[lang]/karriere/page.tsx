import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import { ApplicationForm, ApplicationFormFromParams } from '@/components/ApplicationForm'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { FactsCard, Steps } from '@/components/ServiceSections'
import { company, jobProfiles, siteUrl } from '@/content/site'
import { defaultLocale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { applicationFormTexts } from '@/i18n/form-texts'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

const PATH = '/karriere/'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  const c = t.pages.karriere
  return pageMetadata(lang, PATH, { title: c.meta.title, description: c.meta.description })
}

/**
 * JobPosting markup ONLY for positions marked open with a posting date (brief section 11:
 * "JobPosting-Markup ausschließlich für reale offene Stellen"). Needs a confirmed address.
 * Emitted on the German page only, so the same vacancy is not listed seven times.
 */
function JobPostingJsonLd({ t }: { t: Dictionary }) {
  const { street, postalCode, city } = company.address
  const open = jobProfiles.filter((j) => j.open && j.datePosted)
  if (!open.length || !street || !postalCode) return null
  const data = open.map((j) => {
    const text = t.jobs[j.key]
    return {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: `${text.title} – ${text.area}`,
      description: `<p>${text.description}</p>${
        text.requirements.length ? `<p>Voraussetzungen: ${text.requirements.join('; ')}</p>` : ''
      }`,
      datePosted: j.datePosted,
      ...(j.employmentType.length && { employmentType: j.employmentType }),
      hiringOrganization: { '@type': 'Organization', name: company.name, sameAs: `${siteUrl}/` },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          streetAddress: street,
          postalCode,
          addressLocality: city,
          addressCountry: 'DE',
        },
      },
      directApply: true,
      url: `${siteUrl}${PATH}`,
    }
  })
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export default async function KarrierePage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.karriere
  const formTexts = applicationFormTexts(t)

  return (
    <>
      {lang === defaultLocale && <JobPostingJsonLd t={t} />}

      <PageHero
        lang={lang}
        homeLabel={t.nav.home}
        breadcrumbLabel={t.ui.breadcrumb}
        crumbs={[{ label: t.nav.career, href: PATH }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Link className="btn btn-primary" href="#bewerbung">
              {t.ui.apply}
              <Icon name="arrow" />
            </Link>
            <Link className="btn btn-secondary" href="#stellen">
              {c.hero.ctaSecondary}
            </Link>
          </>
        }
        aside={<FactsCard icon="users" title={c.facts.title} items={c.facts.items} />}
      />

      {/* STELLENPROFILE */}
      <section className="section" id="stellen" aria-labelledby="h-stellen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.profiles.eyebrow}</p>
            <h2 id="h-stellen">{c.profiles.title}</h2>
          </div>
          <div className="cards">
            {jobProfiles.map((j) => {
              const text = t.jobs[j.key]
              return (
                <article className="card job-card" key={j.id}>
                  {j.open && <span className="job-badge">{c.profiles.openBadge}</span>}
                  <p className="tag">{text.area}</p>
                  <h3>{text.title}</h3>
                  <p>{text.description}</p>
                  {text.requirements.length > 0 && (
                    <>
                      <h4 className="job-sub">{c.profiles.requirementsLabel}</h4>
                      <ul className="check-list">
                        {text.requirements.map((r) => (
                          <li key={r}>
                            <Icon name="check" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {j.conditions.length > 0 && (
                    <ul className="check-list job-conditions">
                      {j.conditions.map((r) => (
                        <li key={r}>
                          <Icon name="check" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link className="link-arrow" href={`?bereich=${j.id}#bewerbung`}>
                    {c.profiles.cta}
                    <span className="visually-hidden">
                      : {text.title}, {text.area}
                    </span>
                    <Icon name="arrow" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* WAS WIR BIETEN MÖCHTEN */}
      <section className="section values" aria-labelledby="h-bieten">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.benefits.eyebrow}</p>
            <h2 id="h-bieten">{c.benefits.title}</h2>
          </div>
          <div className="photo-band">
            <Image
              src="/photos/karriere-pflegekraft.jpg"
              alt=""
              fill
              sizes="(max-width: 1240px) 100vw, 1200px"
            />
          </div>
          <ul className="value-list value-list-4">
            {c.benefits.items.map((b) => (
              <li className="value" key={b.title}>
                <Icon name={b.icon} />
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABLAUF */}
      <section className="section area" aria-labelledby="h-ablauf">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.process.eyebrow}</p>
            <h2 id="h-ablauf">{c.process.title}</h2>
          </div>
          <Steps items={c.process.steps} stepLabel={t.ui.step} className="steps-3" />
        </div>
      </section>

      {/* KURZBEWERBUNG */}
      <section className="section" id="bewerbung" aria-labelledby="h-bewerbung">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">{c.form.eyebrow}</p>
            <h2 id="h-bewerbung">{c.form.title}</h2>
            <p className="lead">{c.form.text}</p>
            {company.phoneHref && (
              <p className="callout">
                {c.form.callUs}{' '}
                <a href={`tel:${company.phoneHref}`}>
                  <strong>{company.phone}</strong>
                </a>
              </p>
            )}
          </div>
          {/* Reads ?bereich= on the client; the static HTML renders the same form without preset */}
          <Suspense fallback={<ApplicationForm lang={lang} texts={formTexts} />}>
            <ApplicationFormFromParams lang={lang} texts={formTexts} />
          </Suspense>
        </div>
      </section>
    </>
  )
}
