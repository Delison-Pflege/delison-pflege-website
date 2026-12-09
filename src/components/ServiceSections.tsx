import Image from 'next/image'
import Link from 'next/link'

import { type IconName, type ServiceValue, services } from '@/content/site'
import { type Locale, localePath } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { requestFormTexts } from '@/i18n/form-texts'

import { Icon } from './Icon'
import { RequestForm } from './RequestForm'

/** Building blocks shared by the service pages (Intensivpflege, Häusliche Pflege, Behandlungspflege). */

export function FactsCard({
  icon,
  title,
  items,
}: {
  icon: IconName
  title: string
  items: string[]
}) {
  return (
    <aside className="facts" aria-labelledby="facts-title">
      <div className="facts-icon">
        <Icon name={icon} />
      </div>
      <h2 id="facts-title">{title}</h2>
      <ul className="check-list">
        {items.map((item) => (
          <li key={item}>
            <Icon name="check" />
            {item}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export function Steps({
  items,
  stepLabel,
  className,
}: {
  items: { title: string; text: string }[]
  stepLabel: string
  className?: string
}) {
  return (
    <ol className={className ? `steps ${className}` : 'steps'}>
      {items.map((step, i) => (
        <li className="step" key={step.title}>
          <div className="step-num" aria-hidden="true">
            {i + 1}
          </div>
          <h3>
            <span className="visually-hidden">
              {stepLabel} {i + 1}:{' '}
            </span>
            {step.title}
          </h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function LawBox({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="law-box">
      <span className="law-mark" aria-hidden="true">
        §
      </span>
      <div>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  )
}

/** Request section with the form preset to the page's service. Anchor: #anfrage */
export function RequestSection({
  lang,
  t,
  title,
  text,
  service,
  requester,
  eyebrow,
  formTitle,
}: {
  lang: Locale
  t: Dictionary
  title: string
  text: string
  service?: ServiceValue
  requester?: 'privat' | 'partner'
  eyebrow?: string
  formTitle?: string
}) {
  return (
    <section className="section values" id="anfrage" aria-labelledby="h-anfrage">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">{eyebrow ?? t.ui.requestEyebrow}</p>
          <h2 id="h-anfrage">{title}</h2>
          <p className="lead">{text}</p>
          <p className="emergency" role="note">
            <Icon name="alert" />
            <span>{t.ui.emergency}</span>
          </p>
        </div>
        <RequestForm
          lang={lang}
          texts={requestFormTexts(t)}
          title={formTitle ?? t.ui.yourRequest}
          defaultService={service}
          defaultRequester={requester}
        />
      </div>
    </section>
  )
}

/** Service cards; `exclude` leaves out the current page. */
export function ServiceCards({
  lang,
  t,
  exclude,
  className = 'cards',
}: {
  lang: Locale
  t: Dictionary
  exclude?: string
  className?: string
}) {
  return (
    <div className={className}>
      {services
        .filter((s) => s.href !== exclude)
        .map((s) => {
          const text = t.services[s.key]
          return (
            <article className="card card-photo" key={s.href}>
              <div className="card-media">
                <Image
                  src={s.photo}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 400px"
                />
              </div>
              <div className="card-icon">
                <Icon name={s.icon} />
              </div>
              <p className="tag">{text.tag}</p>
              <h3>{text.label}</h3>
              <p>{text.teaser}</p>
              <Link className="link-arrow" href={localePath(lang, s.href)}>
                {t.ui.learnMore}
                <span className="visually-hidden">
                  {' '}
                  {t.ui.about} {text.label}
                </span>
                <Icon name="arrow" />
              </Link>
            </article>
          )
        })}
    </div>
  )
}

/** Cross-links to the other two service pages. */
export function OtherServices({
  lang,
  t,
  current,
}: {
  lang: Locale
  t: Dictionary
  current: string
}) {
  return (
    <section className="section" aria-labelledby="h-weitere">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{t.ui.otherServices.eyebrow}</p>
          <h2 id="h-weitere">{t.ui.otherServices.title}</h2>
        </div>
        <ServiceCards lang={lang} t={t} exclude={current} className="cards cards-2" />
      </div>
    </section>
  )
}
