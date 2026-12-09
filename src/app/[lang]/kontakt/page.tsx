import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactDetails } from '@/components/ContactDetails'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { RequestForm } from '@/components/RequestForm'
import { company } from '@/content/site'
import { localePath } from '@/i18n/config'
import { requestFormTexts } from '@/i18n/form-texts'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

const PATH = '/kontakt/'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  const c = t.pages.kontakt
  return pageMetadata(lang, PATH, { title: c.meta.title, description: c.meta.description })
}

export default async function KontaktPage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.kontakt

  return (
    <>
      <PageHero
        lang={lang}
        homeLabel={t.nav.home}
        breadcrumbLabel={t.ui.breadcrumb}
        crumbs={[{ label: t.nav.contact, href: PATH }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Link className="btn btn-primary" href="#anfrage">
              {t.ui.requestCare}
              <Icon name="arrow" />
            </Link>
            {company.phoneHref && (
              <a className="btn btn-secondary" href={`tel:${company.phoneHref}`}>
                <Icon name="phone" />
                {company.phone}
              </a>
            )}
          </>
        }
        aside={
          (company.phone || company.email) && (
            <aside className="quick-contact" aria-labelledby="h-direkt">
              <h2 id="h-direkt">{c.quick.title}</h2>
              {company.phone && (
                <a className="quick-row" href={`tel:${company.phoneHref}`}>
                  <span className="ic">
                    <Icon name="phone" />
                  </span>
                  <span>
                    <small>{t.ui.contact.phone}</small>
                    <b>{company.phone}</b>
                  </span>
                </a>
              )}
              {company.email && (
                <a className="quick-row" href={`mailto:${company.email}`}>
                  <span className="ic">
                    <Icon name="mail" />
                  </span>
                  <span>
                    <small>{t.ui.contact.email}</small>
                    <b>{company.email}</b>
                  </span>
                </a>
              )}
            </aside>
          )
        }
      />

      {/* IHR ANLIEGEN */}
      <section className="section" aria-labelledby="h-anliegen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.routes.eyebrow}</p>
            <h2 id="h-anliegen">{c.routes.title}</h2>
          </div>
          <div className="cards">
            {c.routes.items.map((r) => (
              <article className="card" key={r.title}>
                <div className="card-icon">
                  <Icon name={r.icon} />
                </div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <Link className="link-arrow" href={localePath(lang, r.href)}>
                  {r.cta}
                  <Icon name="arrow" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULAR + KONTAKTDATEN */}
      <section className="section values" id="anfrage" aria-labelledby="h-anfrage">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">{c.form.eyebrow}</p>
            <h2 id="h-anfrage">{c.form.title}</h2>
            <p className="lead">{c.form.text}</p>
            <h3 className="details-title">{c.form.detailsTitle}</h3>
            <ContactDetails labels={t.ui.contact} showMapLink />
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
