import type { Metadata } from 'next'
import Link from 'next/link'

import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { FactsCard, OtherServices, RequestSection } from '@/components/ServiceSections'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

const PATH = '/haeusliche-pflege/'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  const c = t.pages.haeuslichePflege
  return pageMetadata(lang, PATH, { title: c.meta.title, description: c.meta.description })
}

export default async function HaeuslichePflegePage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.haeuslichePflege

  return (
    <>
      <PageHero
        lang={lang}
        homeLabel={t.nav.home}
        breadcrumbLabel={t.ui.breadcrumb}
        crumbs={[{ label: t.services.haeuslichePflege.label, href: PATH }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Link className="btn btn-primary" href="#anfrage">
              {c.hero.cta}
              <Icon name="arrow" />
            </Link>
            <Link className="btn btn-secondary" href="#beratung">
              {c.hero.ctaSecondary}
            </Link>
          </>
        }
        aside={<FactsCard icon="home" title={c.facts.title} items={c.facts.items} />}
      />

      {/* LEISTUNGEN NACH SGB XI */}
      <section className="section" aria-labelledby="h-leistungen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.services.eyebrow}</p>
            <h2 id="h-leistungen">{c.services.title}</h2>
          </div>
          <div className="cards">
            {c.services.items.map((s) => (
              <article className="card feature-card" key={s.title}>
                <div className="card-icon">
                  <Icon name={s.icon} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="check-list" aria-label={`${s.title} – ${t.ui.examples}`}>
                  {s.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fineprint">{c.services.note}</p>
        </div>
      </section>

      {/* PFLEGEGRAD & FINANZIERUNG + BERATUNG */}
      <section className="section area" id="beratung" aria-labelledby="h-finanzierung">
        <div className="container split-even">
          <div>
            <p className="eyebrow">{c.financing.eyebrow}</p>
            <h2 id="h-finanzierung">{c.financing.title}</h2>
            {c.financing.paragraphs.map((p) => (
              <p className="lead" key={p}>
                {p}
              </p>
            ))}
          </div>
          <aside className="consult-card" aria-labelledby="h-beratung">
            <div className="card-icon">
              <Icon name="chat" />
            </div>
            <h3 id="h-beratung">{c.consultation.title}</h3>
            <p>{c.consultation.text}</p>
            <Link className="btn btn-primary" href="#anfrage">
              {c.consultation.cta}
              <Icon name="arrow" />
            </Link>
          </aside>
        </div>
      </section>

      {/* ANFRAGE */}
      <RequestSection
        lang={lang}
        t={t}
        title={c.request.title}
        text={c.request.text}
        service="haeusliche-pflege"
      />

      {/* WEITERE LEISTUNGEN */}
      <OtherServices lang={lang} t={t} current={PATH} />
    </>
  )
}
