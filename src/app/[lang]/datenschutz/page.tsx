import type { Metadata } from 'next'

import { LegalPage, ReviewNote } from '@/components/LegalPage'
import { Confirmed } from '@/components/Placeholder'
import { company, privacy } from '@/content/site'
import { type LangParams, pageMetadata, resolve } from '@/i18n/server'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolve(params)
  return pageMetadata(lang, '/datenschutz/', {
    title: t.legal.privacyTitle,
    description: t.legal.privacyDescription,
    absoluteTitle: false,
    noindex: true,
  })
}

/**
 * Datenschutzerklärung (DSGVO), written for the site's ACTUAL setup:
 * no cookies, no analytics/tracking, no social plugins, self-hosted fonts, no embedded maps,
 * forms are e-mailed and not stored on the web server. Update this page whenever the setup changes.
 * Draft – must be reviewed by a legal professional before launch (brief section 10).
 */
export default async function DatenschutzPage({ params }: LangParams) {
  const { lang, t } = await resolve(params)
  const { street, postalCode, city } = company.address
  const dpo = privacy.dataProtectionOfficer

  return (
    <LegalPage lang={lang} t={t} slug="datenschutz" title={t.legal.privacyTitle}>
      <p className="legal-intro">
        Der Schutz Ihrer persönlichen Daten ist uns wichtig. Nachfolgend informieren wir Sie
        darüber, welche personenbezogenen Daten wir beim Besuch dieser Website verarbeiten, zu
        welchen Zwecken und auf welcher Rechtsgrundlage.
      </p>

      <h2>1. Verantwortliche Stelle</h2>
      <p>
        {company.name}
        <br />
        <Confirmed value={street} label="Anschrift">
          {street}, {postalCode} {city}
        </Confirmed>
        <br />
        {company.phone && (
          <>
            Telefon: <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            <br />
          </>
        )}
        {company.email && (
          <>
            E-Mail: <a href={`mailto:${company.email}`}>{company.email}</a>
            <br />
          </>
        )}
        Vertreten durch die Geschäftsführung:{' '}
        <Confirmed value={company.legal.managingDirectors} label="Namen der Geschäftsführung">
          {company.legal.managingDirectors}
        </Confirmed>
      </p>

      <h2>2. Datenschutzbeauftragte/r</h2>
      {dpo ? (
        <p>
          {dpo.name ? (
            <>
              {dpo.name}
              <br />
            </>
          ) : (
            'Sie erreichen unsere/n Datenschutzbeauftragte/n unter:'
          )}{' '}
          E-Mail: <a href={`mailto:${dpo.email}`}>{dpo.email}</a>
        </p>
      ) : (
        <p>
          <Confirmed value={null} label="Kontakt der/des Datenschutzbeauftragten" />{' '}
          <ReviewNote>
            Benennungspflicht nach Art. 37 DSGVO / § 38 BDSG prüfen – bei einem Pflegedienst
            (Gesundheitsdaten als Kerntätigkeit) in der Regel erforderlich.
          </ReviewNote>
        </p>
      )}

      <h2>3. Das Wichtigste in Kürze</h2>
      <ul>
        <li>
          Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste.
        </li>
        <li>Es sind keine Social-Media-Plugins und keine Werbedienste eingebunden.</li>
        <li>
          Schriftarten werden von unserem eigenen Server geladen; beim Seitenaufruf werden keine
          Daten an Schriftanbieter übertragen.
        </li>
        <li>
          Karten sind nicht eingebettet. Eine Karte wird nur geöffnet, wenn Sie den entsprechenden
          Link anklicken (siehe Abschnitt 9).
        </li>
        <li>
          Formulareingaben werden per E-Mail an uns übermittelt und nicht auf dem Webserver
          gespeichert.
        </li>
      </ul>

      <h2>4. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird betrieben bei:{' '}
        <Confirmed value={privacy.hostingProvider} label="Hosting-Anbieter und Serverstandort">
          {privacy.hostingProvider}
        </Confirmed>
        . Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO (Data
        Processing Addendum).{' '}
        <ReviewNote>
          Render-DPA im Render-Dashboard abschließen (für alle Tarife verfügbar) und diesen
          Abschnitt rechtlich prüfen lassen.
        </ReviewNote>
      </p>
      <p>
        Render Services, Inc. hat ihren Sitz in den USA. Auch wenn die Website in Frankfurt am Main
        betrieben wird, ist ein Zugriff aus den USA, etwa im Rahmen von Wartung und Support, nicht
        ausgeschlossen. Render ist nach dem EU-U.S. Data Privacy Framework zertifiziert; für
        Übermittlungen an zertifizierte Unternehmen besteht ein Angemessenheitsbeschluss der
        EU-Kommission (Art. 45 DSGVO). Render stützt Übermittlungen in die USA nach eigenen Angaben
        auf dieses Abkommen und/oder auf Standarddatenschutzklauseln (Art. 46 DSGVO).
      </p>
      <p>
        Beim Aufruf der Website verarbeitet unser Hosting-Anbieter technisch notwendige Daten, die
        Ihr Browser übermittelt, insbesondere Ihre IP-Adresse sowie Datum und Uhrzeit des Abrufs und
        die aufgerufene Seite. Diese Daten dienen dazu, die Website auszuliefern und ihre Sicherheit
        und Stabilität zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser
        berechtigtes Interesse liegt im sicheren Betrieb der Website.
      </p>
      <p>
        Einzelne Seitenaufrufe werden in unserem Tarif nicht protokolliert (keine
        Zugriffs-Logfiles). Die Website schreibt lediglich technische Betriebsmeldungen, etwa
        Fehlermeldungen, in ein Protokoll; diese enthalten weder IP-Adressen noch Formularinhalte
        und werden nach{' '}
        <Confirmed value={privacy.serverLogRetention} label="Speicherdauer der Logfiles">
          {privacy.serverLogRetention}
        </Confirmed>{' '}
        automatisch gelöscht.
      </p>
      <p>
        Die Verbindung zu dieser Website ist durch TLS verschlüsselt. Sie erkennen dies am
        Schloss-Symbol und an „https://“ in der Adresszeile Ihres Browsers.
      </p>

      <h2>5. Versorgungsanfrage über das Kontaktformular</h2>
      <p>
        Wenn Sie uns über das Formular eine Anfrage senden, verarbeiten wir die Angaben, die Sie
        dort machen: Name, Telefonnummer oder E-Mail-Adresse, ob Sie als betroffene
        Person/Angehörige oder als Klinik/Kooperationspartner anfragen, den gewünschten
        Leistungsbereich sowie – freiwillig – Postleitzahl und gewünschte Rückrufzeit. Zusätzlich
        übermitteln wir, in welcher Sprache Sie die Website genutzt haben, damit wir Sie möglichst
        in Ihrer Sprache ansprechen können. Wir verwenden diese Daten ausschließlich, um Ihre
        Anfrage zu bearbeiten und mit Ihnen Kontakt aufzunehmen.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Durchführung vorvertraglicher Maßnahmen auf
        Ihre Anfrage) sowie Art. 6 Abs. 1 lit. f DSGVO (Beantwortung von Anfragen).
      </p>
      <p>
        Die Wahl eines Leistungsbereichs (zum Beispiel außerklinische Intensivpflege) kann
        Rückschlüsse auf den Gesundheitszustand der zu versorgenden Person zulassen. Solche Angaben
        verarbeiten wir nur, soweit dies für die Anbahnung und Planung einer pflegerischen
        Versorgung erforderlich ist, auf Grundlage von Art. 9 Abs. 2 lit. h DSGVO i. V. m. § 22 Abs.
        1 Nr. 1 lit. b BDSG. Sie werden nur von Personen bearbeitet, die einer beruflichen
        Schweigepflicht unterliegen oder zur Vertraulichkeit verpflichtet sind.{' '}
        <ReviewNote>
          Rechtsgrundlage nach Art. 9 DSGVO juristisch bestätigen lassen (Pflichtenheft, Abschnitt
          08).
        </ReviewNote>
      </p>
      <p>
        Bitte übermitteln Sie über das Formular keine medizinischen Unterlagen oder vertraulichen
        Gesundheitsdaten. Das Formular fragt solche Angaben bewusst nicht ab.
      </p>
      <p>
        Ihre Angaben werden verschlüsselt per E-Mail an uns übermittelt. Für den E-Mail-Versand
        nutzen wir{' '}
        <Confirmed value={privacy.mailProvider} label="E-Mail-Dienst">
          {privacy.mailProvider}
        </Confirmed>{' '}
        (siehe Abschnitt 8). Auf dem Webserver werden die Formularinhalte nicht gespeichert.
        Anfragen bewahren wir auf, solange es für die Bearbeitung erforderlich ist, und löschen sie
        anschließend nach{' '}
        <Confirmed value={privacy.requestRetention} label="Speicherdauer der Anfragen">
          {privacy.requestRetention}
        </Confirmed>
        , sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Kommt ein
        Versorgungsvertrag zustande, gelten die gesetzlichen Aufbewahrungsfristen für die
        Pflegedokumentation.
      </p>
      <p>
        Zum Schutz vor automatisierten Spam-Einsendungen enthält das Formular ein für Menschen
        unsichtbares Feld; außerdem begrenzen wir kurzzeitig die Zahl der Einsendungen je
        Verbindung. Dafür wird die IP-Adresse nur im Arbeitsspeicher und nur für einige Minuten
        vorgehalten (Art. 6 Abs. 1 lit. f DSGVO). Dienste Dritter wie CAPTCHAs setzen wir nicht ein.
      </p>

      <h2>6. Bewerbungen über die Kurzbewerbung</h2>
      <p>
        Wenn Sie sich über unsere Kurzbewerbung bewerben, verarbeiten wir Vorname, Nachname,
        Telefonnummer oder E-Mail-Adresse, den gewünschten Tätigkeitsbereich sowie – freiwillig –
        Ihre Qualifikation und den gewünschten Eintrittstermin. Angaben zu Gesundheit, Religion oder
        Familienstand fragen wir nicht ab; bitte machen Sie solche Angaben auch nicht.
      </p>
      <p>
        Die Verarbeitung erfolgt zur Durchführung des Bewerbungsverfahrens auf Grundlage von Art. 6
        Abs. 1 lit. b DSGVO i. V. m. Art. 88 DSGVO. Die Bewerbung wird verschlüsselt per E-Mail an
        die zuständigen Personen bei uns übermittelt und nicht auf dem Webserver gespeichert. Kommt
        kein Beschäftigungsverhältnis zustande, löschen wir Ihre Daten nach{' '}
        <Confirmed value={privacy.applicationRetention} label="Speicherdauer der Bewerbungen">
          {privacy.applicationRetention}
        </Confirmed>
        , sofern Sie nicht in eine längere Speicherung eingewilligt haben.
      </p>

      <h2>7. Kontakt per E-Mail oder Telefon</h2>
      <p>
        Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten wir Ihre Angaben zur
        Bearbeitung Ihres Anliegens auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (bei Bezug zu einem
        Vertrag oder vorvertraglichen Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO (allgemeine
        Anfragen). E-Mails löschen wir, wenn Ihr Anliegen erledigt ist, spätestens nach{' '}
        <Confirmed value={privacy.requestRetention} label="Speicherdauer der Anfragen">
          {privacy.requestRetention}
        </Confirmed>
        , sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>8. Empfänger und E-Mail-Postfach</h2>
      <p>
        Innerhalb von {company.name} erhalten nur die Personen Zugriff auf Ihre Daten, die sie für
        die Bearbeitung Ihres Anliegens benötigen. Wir verkaufen Ihre Daten nicht und geben sie
        nicht zu Werbezwecken weiter. Als Auftragsverarbeiter nach Art. 28 DSGVO setzen wir ein:
      </p>
      <ul>
        <li>Render Services, Inc. für den Betrieb der Website (siehe Abschnitt 4),</li>
        <li>
          Google Ireland Limited (Google Workspace) für unser E-Mail-Postfach und für die Zustellung
          der Formulare.
        </li>
      </ul>
      <p>
        Formularanfragen, Bewerbungen und E-Mails an uns werden in unserem Google-Workspace-Postfach
        gespeichert. Google kann Daten auch auf Servern der Google LLC in den USA verarbeiten.
        Google LLC ist nach dem EU-U.S. Data Privacy Framework zertifiziert; ergänzend gelten die
        Standarddatenschutzklauseln der EU-Kommission (Art. 45 und Art. 46 DSGVO).{' '}
        <ReviewNote>
          Im Google-Admin-Konto die Datenverarbeitungsbedingungen (Cloud Data Processing Addendum)
          akzeptieren und diesen Abschnitt rechtlich prüfen lassen.
        </ReviewNote>
      </p>
      <p>
        Die Angaben in den Formularen sind freiwillig. Ohne Name und Kontaktmöglichkeit können wir
        Ihre Anfrage oder Bewerbung jedoch nicht bearbeiten. Eine gesetzliche oder vertragliche
        Pflicht zur Bereitstellung besteht nicht.
      </p>

      <h2>9. Kartenlink (OpenStreetMap)</h2>
      <p>
        Auf unserer Kontaktseite verlinken wir unsere Anschrift auf OpenStreetMap. Die Karte ist
        nicht eingebettet; erst wenn Sie den Link anklicken, öffnet sich die Website der
        OpenStreetMap Foundation in einem neuen Fenster, und es gelten deren
        Datenschutzbestimmungen:{' '}
        <a
          href="https://osmfoundation.org/wiki/Privacy_Policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          osmfoundation.org/wiki/Privacy_Policy
        </a>
        .
      </p>

      <h2>10. Ihre Rechte</h2>
      <p>Sie haben im Rahmen der gesetzlichen Vorgaben jederzeit das Recht auf</p>
      <ul>
        <li>Auskunft über Ihre bei uns gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
        <li>Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>
          Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO aus Gründen,
          die sich aus Ihrer besonderen Situation ergeben (Art. 21 DSGVO),
        </li>
        <li>
          Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).
        </li>
      </ul>
      <p>
        Wenden Sie sich dazu einfach an die oben genannten Kontaktdaten. Außerdem haben Sie das
        Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Für uns
        zuständig ist die Berliner Beauftragte für Datenschutz und Informationsfreiheit (
        <a href="https://www.datenschutz-berlin.de" target="_blank" rel="noopener noreferrer">
          www.datenschutz-berlin.de
        </a>
        ).
      </p>

      <h2>11. Keine automatisierte Entscheidungsfindung</h2>
      <p>
        Wir treffen keine Entscheidungen, die ausschließlich auf einer automatisierten Verarbeitung
        einschließlich Profiling beruhen (Art. 22 DSGVO).
      </p>

      <h2>12. Aktualität dieser Datenschutzerklärung</h2>
      <p>
        Stand: {privacy.lastUpdated}. Wir passen diese Datenschutzerklärung an, wenn sich die
        Website oder die eingesetzte Technik ändert. Es gilt die jeweils hier veröffentlichte
        Fassung.
      </p>
    </LegalPage>
  )
}
