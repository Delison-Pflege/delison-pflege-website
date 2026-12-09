import type { Metadata } from 'next'
import Link from 'next/link'

import { AreaIllustration } from '@/components/AreaIllustration'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { FactsCard, RequestSection, ServiceCards, Steps } from '@/components/ServiceSections'
import { company } from '@/content/site'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

const PATH = '/kooperationspartner/'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  const c = t.pages.kooperationspartner
  return pageMetadata(lang, PATH, { title: c.meta.title, description: c.meta.description })
}

export default async function KooperationspartnerPage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.kooperationspartner

  return (
    <>
      <PageHero
        lang={lang}
        homeLabel={t.nav.home}
        breadcrumbLabel={t.ui.breadcrumb}
        crumbs={[{ label: t.nav.partners, href: PATH }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Link className="btn btn-primary" href="#anfrage">
              {c.hero.cta}
              <Icon name="arrow" />
            </Link>
            {company.phoneHref ? (
              <a className="btn btn-secondary" href={`tel:${company.phoneHref}`}>
                <Icon name="phone" />
                {c.hero.ctaSecondary}
              </a>
            ) : (
              <Link className="btn btn-secondary" href="#anfrage">
                {c.hero.ctaSecondary}
              </Link>
            )}
          </>
        }
        aside={<FactsCard icon="steth" title={c.facts.title} items={c.facts.items} />}
      />

      {/* FÜR WEN */}
      <section className="section" aria-labelledby="h-partner">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.partners.eyebrow}</p>
            <h2 id="h-partner">{c.partners.title}</h2>
          </div>
          <ul className="partner-grid">
            {c.partners.items.map((p) => (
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

      {/* ÜBERLEITUNG */}
      <section className="section area" aria-labelledby="h-ueberleitung">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.process.eyebrow}</p>
            <h2 id="h-ueberleitung">{c.process.title}</h2>
            <p className="lead">{c.process.text}</p>
          </div>
          <Steps items={c.process.steps} stepLabel={t.ui.step} />
        </div>
      </section>

      {/* SICHERER AUSTAUSCH */}
      <section className="section" aria-labelledby="h-unterlagen">
        <div className="container narrow">
          <div className="secure-box">
            <span className="secure-icon" aria-hidden="true">
              <Icon name="shield" />
            </span>
            <div>
              <h2 id="h-unterlagen">{c.documents.title}</h2>
              {c.documents.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEISTUNGEN */}
      <section className="section values" aria-labelledby="h-leistungen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.services.eyebrow}</p>
            <h2 id="h-leistungen">{c.services.title}</h2>
          </div>
          <ServiceCards lang={lang} t={t} />
        </div>
      </section>

      {/* VERSORGUNGSGEBIET */}
      <section className="section" aria-labelledby="h-gebiet">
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
          </div>
          <AreaIllustration
            caption={c.area.caption}
            label={t.areaMap.label}
            neukoelln={t.areaMap.neukoelln}
          />
        </div>
      </section>

      {/* ANFRAGE – "Klinik oder Partner" preselected */}
      <RequestSection
        lang={lang}
        t={t}
        eyebrow={c.request.eyebrow}
        title={c.request.title}
        text={c.request.text}
        requester="partner"
      />
    </>
  )
}
