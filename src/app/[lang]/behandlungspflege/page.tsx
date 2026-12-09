import type { Metadata } from 'next'
import Link from 'next/link'

import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import {
  FactsCard,
  LawBox,
  OtherServices,
  RequestSection,
  Steps,
} from '@/components/ServiceSections'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

const PATH = '/behandlungspflege/'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  const c = t.pages.behandlungspflege
  return pageMetadata(lang, PATH, { title: c.meta.title, description: c.meta.description })
}

export default async function BehandlungspflegePage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.behandlungspflege

  return (
    <>
      <PageHero
        lang={lang}
        homeLabel={t.nav.home}
        breadcrumbLabel={t.ui.breadcrumb}
        crumbs={[{ label: t.services.behandlungspflege.label, href: PATH }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Link className="btn btn-primary" href="#anfrage">
              {c.hero.cta}
              <Icon name="arrow" />
            </Link>
            <Link className="btn btn-secondary" href="#ablauf">
              {c.hero.ctaSecondary}
            </Link>
          </>
        }
        aside={<FactsCard icon="steth" title={c.facts.title} items={c.facts.items} />}
      />

      {/* MÖGLICHE LEISTUNGEN */}
      <section className="section values" aria-labelledby="h-leistungen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.services.eyebrow}</p>
            <h2 id="h-leistungen">{c.services.title}</h2>
            <p className="lead">{c.services.intro}</p>
          </div>
          <ul className="service-grid">
            {c.services.items.map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
          <p className="fineprint">{c.services.note}</p>
        </div>
      </section>

      {/* ABLAUF */}
      <section className="section area" id="ablauf" aria-labelledby="h-ablauf">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.process.eyebrow}</p>
            <h2 id="h-ablauf">{c.process.title}</h2>
          </div>
          <Steps items={c.process.steps} stepLabel={t.ui.step} className="steps-3" />
        </div>
      </section>

      {/* KOSTEN */}
      <section className="section" aria-labelledby="h-kosten">
        <div className="container narrow">
          <p className="eyebrow">{c.costs.eyebrow}</p>
          <h2 id="h-kosten">{c.costs.title}</h2>
          <LawBox paragraphs={c.costs.paragraphs} />
        </div>
      </section>

      {/* ANFRAGE */}
      <RequestSection
        lang={lang}
        t={t}
        title={c.request.title}
        text={c.request.text}
        service="behandlungspflege"
      />

      {/* WEITERE LEISTUNGEN */}
      <OtherServices lang={lang} t={t} current={PATH} />
    </>
  )
}
