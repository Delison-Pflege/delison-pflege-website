import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { AreaIllustration } from '@/components/AreaIllustration'
import { Icon } from '@/components/Icon'
import { PageHero } from '@/components/PageHero'
import { company, isProduction, team } from '@/content/site'
import { localePath } from '@/i18n/config'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

const PATH = '/ueber-uns/'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  const c = t.pages.ueberUns
  return pageMetadata(lang, PATH, { title: c.meta.title, description: c.meta.description })
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

export default async function UeberUnsPage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const c = t.pages.ueberUns
  const L = (href: string) => localePath(lang, href)

  // Live: only approved, named members. Staging: show all roles so missing data is visible.
  const visibleTeam = team.filter((m) => (m.published && m.name) || !isProduction)

  return (
    <>
      <PageHero
        lang={lang}
        homeLabel={t.nav.home}
        breadcrumbLabel={t.ui.breadcrumb}
        crumbs={[{ label: t.nav.about, href: PATH }]}
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        actions={
          <>
            <Link className="btn btn-primary" href={L('/kontakt/')}>
              {c.hero.cta}
              <Icon name="arrow" />
            </Link>
            <Link className="btn btn-secondary" href={L('/karriere/')}>
              {c.hero.ctaSecondary}
            </Link>
          </>
        }
        aside={
          <aside className="claim-card" aria-label={c.claim.label}>
            <Image
              src="/brand/delison-mark-white.png"
              alt=""
              width={65}
              height={72}
              unoptimized
              className="claim-mark"
            />
            <p className="claim-title">{c.claim.title}</p>
            <p className="claim-line">{c.claim.line}</p>
          </aside>
        }
      />

      {/* WERTE */}
      <section className="section" aria-labelledby="h-werte">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{c.values.eyebrow}</p>
            <h2 id="h-werte">{c.values.title}</h2>
          </div>
          <ul className="value-list value-list-4">
            {c.values.items.map((v) => (
              <li className="value" key={v.title}>
                <Icon name={v.icon} />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FLIER BAND */}
      <section className="brand-band" aria-label={c.band.label}>
        <div className="container brand-band-inner">
          <ul>
            {c.band.items.map((b) => (
              <li key={b.label}>
                <Icon name={b.icon} />
                {b.label}
              </li>
            ))}
          </ul>
          <p>
            <strong>{c.band.slogan[0]}</strong>
            <br />
            {c.band.slogan[1]}
          </p>
        </div>
      </section>

      {/* TEAM – hidden on the live site until approved names exist */}
      {visibleTeam.length > 0 && (
        <section className="section" aria-labelledby="h-team">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{c.team.eyebrow}</p>
              <h2 id="h-team">{c.team.title}</h2>
              <p className="lead">{c.team.text}</p>
            </div>
            <ul className="team-grid">
              {visibleTeam.map((m) => (
                <li className="team-card" key={m.role}>
                  {m.photo ? (
                    <Image
                      className="team-photo"
                      src={m.photo}
                      alt={m.name ?? ''}
                      width={320}
                      height={360}
                    />
                  ) : (
                    <div className="team-avatar" aria-hidden="true">
                      {m.name ? initials(m.name) : <Icon name="user" />}
                    </div>
                  )}
                  <div className="team-body">
                    <h3>{m.name ?? <span className="ph">Name folgt</span>}</h3>
                    <p className="team-role">{t.teamRoles[m.role]}</p>
                    {m.qualification ? (
                      <p className="team-qual">{m.qualification}</p>
                    ) : (
                      !isProduction && <span className="ph">Qualifikation folgt</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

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
          </div>
          <AreaIllustration
            caption={c.area.caption}
            label={t.areaMap.label}
            neukoelln={t.areaMap.neukoelln}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section career" aria-labelledby="h-cta">
        <div className="container split-even">
          <div>
            <h2 id="h-cta">{c.cta.title}</h2>
            <p className="lead">{c.cta.text}</p>
          </div>
          <div className="actions cta-actions">
            <Link className="btn btn-light" href={L('/kontakt/')}>
              {c.cta.button}
              <Icon name="arrow" />
            </Link>
            {company.phoneHref && (
              <a className="btn btn-outline-light" href={`tel:${company.phoneHref}`}>
                <Icon name="phone" />
                {company.phone}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
