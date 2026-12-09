import { isProduction, missingLegalItems } from '@/content/site'
import { defaultLocale, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

import { Icon } from './Icon'
import { Breadcrumb } from './PageHero'

/**
 * Layout for Impressum / Datenschutz. On staging a banner lists what is still missing for this
 * page and reminds that the texts need a professional legal review before launch (brief § 10).
 */
export function LegalPage({
  lang,
  t,
  slug,
  title,
  children,
}: {
  lang: Locale
  t: Dictionary
  slug: 'impressum' | 'datenschutz'
  /** Page title in the visitor's language */
  title: string
  children: React.ReactNode
}) {
  const missing = missingLegalItems().filter((m) => m.page === slug)

  // Launch gate: the live site must never ship an incomplete Impressum/Datenschutz.
  // The production build stops here and lists exactly what is missing in src/content/site.ts.
  if (isProduction && missing.length > 0) {
    throw new Error(
      `Launch blocked – /${slug}/ is missing required data (fill in src/content/site.ts): ` +
        missing.map((m) => m.label).join(', '),
    )
  }

  return (
    <>
      <section className="page-hero legal-hero" aria-labelledby="page-title">
        <div className="container narrow">
          <Breadcrumb
            lang={lang}
            homeLabel={t.nav.home}
            ariaLabel={t.ui.breadcrumb}
            items={[{ label: title, href: `/${slug}/` }]}
          />
          <h1 id="page-title">{title}</h1>
        </div>
      </section>
      <div className="section legal-section">
        <div className="container narrow">
          {!isProduction && (
            <aside className="draft-banner" aria-label="Hinweis für die Freigabe">
              <Icon name="alert" />
              <div>
                <strong>Entwurf – vor Veröffentlichung rechtlich prüfen lassen.</strong>
                {missing.length > 0 ? (
                  <>
                    <span> Es fehlen noch:</span>
                    <ul>
                      {missing.map((m) => (
                        <li key={m.label}>{m.label}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <span> Alle Pflichtangaben sind eingetragen.</span>
                )}
                <small>
                  Dieser Hinweis erscheint nur auf der Testumgebung, nie auf der Live-Seite.
                </small>
              </div>
            </aside>
          )}
          {lang !== defaultLocale && t.legal.germanOnly && (
            <p className="legal-lang-note" role="note">
              <Icon name="alert" />
              <span>{t.legal.germanOnly}</span>
            </p>
          )}
          {/* The legal text is German in every language version (binding version) */}
          <div className="legal" lang="de">
            {children}
          </div>
        </div>
      </div>
    </>
  )
}

/** A note for the legal reviewer – visible on staging only. */
export function ReviewNote({ children }: { children: React.ReactNode }) {
  if (isProduction) return null
  return <span className="review-note">Zur Prüfung: {children}</span>
}
