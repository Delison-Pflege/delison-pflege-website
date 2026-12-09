import type { Metadata } from 'next'
import Image from 'next/image'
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

const PATH = '/intensivpflege/'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  const c = t.pages.intensivpflege
  return pageMetadata(lang, PATH, { title: c.meta.title, description: c.meta.description })
}

export default async function IntensivpflegePage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.intensivpflege

  return (
    <>
      <PageHero
        lang={lang}
        homeLabel={t.nav.home}
        breadcrumbLabel={t.ui.breadcrumb}
        crumbs={[{ label: t.services.intensivpflege.label, href: PATH }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Link className="btn btn-primary" href="#anfrage">
              {c.hero.cta}
              <Icon name="arrow" />
            </Link>
            <Link className="btn btn-secondary" href="#ueberleitung">
              {c.hero.ctaSecondary}
            </Link>
          </>
        }
        aside={<FactsCard icon="lungs" title={c.facts.title} items={c.facts.items} />}
      />

      {/* FÜR WEN */}
      <section className="section" aria-labelledby="h-fuer-wen">
        <div className="container split">
          <div>
            <p className="eyebrow">{c.audience.eyebrow}</p>
            <h2 id="h-fuer-wen">{c.audience.title}</h2>
            <p className="lead">{c.audience.text}</p>
          </div>
          <div>
            <ul className="example-list" aria-label={t.ui.examples}>
              {c.audience.examples.map((e) => (
                <li key={e}>
                  <span className="ic">
                    <Icon name="lungs" />
                  </span>
                  {e}
                </li>
              ))}
            </ul>
            <p className="callout">{c.audience.note}</p>
          </div>
        </div>
      </section>

      {/* MÖGLICHE LEISTUNGEN */}
      <section className="section values" aria-labelledby="h-leistungen">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.services.eyebrow}</p>
            <h2 id="h-leistungen">{c.services.title}</h2>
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

      {/* 1:1-VERSORGUNG */}
      <section className="section" aria-labelledby="h-eins-zu-eins">
        <div className="container split-even">
          <div>
            <p className="eyebrow">{c.oneToOne.eyebrow}</p>
            <h2 id="h-eins-zu-eins">{c.oneToOne.title}</h2>
            {c.oneToOne.paragraphs.map((p) => (
              <p className="lead" key={p}>
                {p}
              </p>
            ))}
          </div>
          <div className="ratio-card" aria-hidden="true">
            <Image
              className="ratio-photo"
              src="/photos/intensivpflege.jpg"
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 560px"
            />
            <span className="ratio">1:1</span>
            <span className="ratio-caption">{c.oneToOne.cardCaption}</span>
            <Icon name="home" />
          </div>
        </div>
      </section>

      {/* ÜBERLEITUNG */}
      <section className="section area" id="ueberleitung" aria-labelledby="h-ueberleitung">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.transition.eyebrow}</p>
            <h2 id="h-ueberleitung">{c.transition.title}</h2>
            <p className="lead">{c.transition.text}</p>
          </div>
          <Steps items={c.transition.steps} stepLabel={t.ui.step} />
          <div className="partner-note">
            <p>{c.transition.partnerNote}</p>
            <Link className="btn btn-primary" href="#anfrage">
              {c.transition.cta}
              <Icon name="arrow" />
            </Link>
          </div>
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
        eyebrow={c.request.eyebrow}
        title={c.request.title}
        text={c.request.text}
        service="intensivpflege"
      />

      {/* WEITERE LEISTUNGEN */}
      <OtherServices lang={lang} t={t} current={PATH} />
    </>
  )
}
