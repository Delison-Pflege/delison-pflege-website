import type { Metadata } from 'next'

import { LegalPage, ReviewNote } from '@/components/LegalPage'
import { Confirmed } from '@/components/Placeholder'
import { company } from '@/content/site'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  return pageMetadata(lang, '/impressum/', {
    title: t.legal.imprintTitle,
    description: t.legal.imprintDescription,
    absoluteTitle: false,
    noindex: true,
  })
}

/**
 * Impressum nach § 5 DDG (brief section 10). Only confirmed data is shown on the live site;
 * the legal review must happen before launch.
 */
export default async function ImpressumPage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const { street, postalCode, city } = company.address
  const { managingDirectors, registerCourt, registerNumber, vatId, contentResponsible } =
    company.legal

  return (
    <LegalPage lang={lang} t={t} slug="impressum" title={t.legal.imprintTitle}>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {company.name}
        <br />
        <Confirmed value={street} label="Straße und Hausnummer">
          {street}
          <br />
          {postalCode} {city}
        </Confirmed>
      </p>

      <h2>Vertreten durch</h2>
      <p>
        Geschäftsführung:{' '}
        <Confirmed value={managingDirectors} label="Namen der Geschäftsführung">
          {managingDirectors}
        </Confirmed>
      </p>

      <h2>Kontakt</h2>
      <p>
        {company.phone && (
          <>
            Telefon: <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            <br />
          </>
        )}
        {company.fax && (
          <>
            Fax: {company.fax}
            <br />
          </>
        )}
        {company.email && (
          <>
            E-Mail: <a href={`mailto:${company.email}`}>{company.email}</a>
          </>
        )}
      </p>

      <h2>Registereintrag</h2>
      <p>
        Eintragung im Handelsregister.
        <br />
        Registergericht:{' '}
        <Confirmed value={registerCourt} label="Registergericht laut Handelsregisterauszug">
          {registerCourt}
        </Confirmed>
        <br />
        Registernummer: {registerNumber}
      </p>

      {vatId ? (
        <>
          <h2>Umsatzsteuer-Identifikationsnummer</h2>
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {vatId}</p>
        </>
      ) : (
        <p>
          <ReviewNote>
            Hat DELISON eine Umsatzsteuer-Identifikationsnummer? Falls ja, muss sie hier stehen
            (src/content/site.ts, legal.vatId). Pflegeleistungen sind oft umsatzsteuerfrei – dann
            entfällt die Angabe.
          </ReviewNote>
        </p>
      )}

      <p>
        <ReviewNote>
          Juristisch prüfen, ob eine zuständige Aufsichtsbehörde (§ 5 Abs. 1 Nr. 3 DDG) oder die
          Versorgungsverträge mit den Pflege- und Krankenkassen (§ 72 SGB XI, § 132a SGB V) genannt
          werden sollen – nur mit Angaben, die DELISON bestätigt.
        </ReviewNote>
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.{' '}
        <ReviewNote>
          Aussage von DELISON bestätigen lassen (Pflicht zur Angabe nach § 36 VSBG abhängig von der
          Zahl der Beschäftigten).
        </ReviewNote>
      </p>

      <h2>Bildnachweise</h2>
      <p>Logo: {company.name}.</p>
      <p>
        Fotos (Symbolbilder): Unsplash, Unsplash-Lizenz – Age Cymru, Centers for Disease Control and
        Prevention (CDC), Maria Luísa Queiroz. Die abgebildeten Personen sind keine Mitarbeitenden
        und keine Patientinnen oder Patienten von {company.name}.
      </p>
    </LegalPage>
  )
}
