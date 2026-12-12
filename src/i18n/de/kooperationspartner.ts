import type { IconName } from '@/content/site'

/**
 * Für Kliniken und Kooperationspartner – copy from the brief (section 06), following the clinic
 * journey from section 02: Intensivpflege/Kooperationspartner → Überleitungsanfrage →
 * Abstimmung mit der Pflegedienstleitung.
 *
 * Rules: medical documents only via an agreed secure channel; operating radius and AKI locations
 * to be confirmed separately – no blanket coverage promise; no claim of an AKI approval (§ 132l
 * SGB V) before DELISON confirms it.
 */
export const kooperationspartner = {
  meta: {
    title: 'Für Kliniken & Kooperationspartner | DELISON Berlin',
    description:
      'Überleitung in die häusliche Versorgung: DELISON ist Ansprechpartner für Kliniken, Sozialdienste, Entlassmanagement, Ärzte und Rehabilitationseinrichtungen in Berlin.',
  },
  hero: {
    eyebrow: 'Kooperation & Überleitung',
    title: 'Für Kliniken und Kooperationspartner',
    cta: 'Überleitung anfragen',
    ctaSecondary: 'Kooperation besprechen',
    text: 'Eine gut vorbereitete Überleitung ist entscheidend für den Übergang in die häusliche Versorgung. DELISON möchte als Ansprechpartner für Kliniken, Sozialdienste, Entlassmanagement, Ärzte, Rehabilitationseinrichtungen und weitere Versorgungspartner zur Verfügung stehen.',
  },
  facts: {
    title: 'Auf einen Blick',
    items: [
      'Ansprechpartner für Überleitung und Kooperation',
      'Abstimmung mit der Pflegedienstleitung',
      'Bedarf, Kapazitäten und Beginn gemeinsam planen',
      'Medizinische Unterlagen nur über einen sicheren Übermittlungsweg',
    ],
  },
  partners: {
    eyebrow: 'Ihre Ansprechpartner bei DELISON',
    title: 'Für wen wir da sind',
    items: [
      { icon: 'steth', label: 'Kliniken' },
      { icon: 'users', label: 'Sozialdienste' },
      { icon: 'clip', label: 'Entlassmanagement' },
      { icon: 'plus', label: 'Ärztinnen und Ärzte' },
      { icon: 'home', label: 'Rehabilitationseinrichtungen' },
      { icon: 'chat', label: 'Weitere Versorgungspartner' },
    ] satisfies { icon: IconName; label: string }[],
  },
  process: {
    eyebrow: 'Überleitung',
    title: 'So stimmen wir die Überleitung ab',
    text: 'Wir stimmen Versorgungsbedarf, mögliche Kapazitäten, organisatorische Voraussetzungen und den geplanten Beginn gemeinsam ab.',
    steps: [
      {
        title: 'Überleitung anfragen',
        text: 'Über das Formular oder telefonisch – ohne medizinische Unterlagen.',
      },
      {
        title: 'Abstimmung mit der PDL',
        text: 'Unsere Pflegedienstleitung bespricht Versorgungsbedarf und mögliche Kapazitäten.',
      },
      {
        title: 'Voraussetzungen klären',
        text: 'Organisatorische Voraussetzungen und benötigte Hilfsmittel gemeinsam vorbereiten.',
      },
      {
        title: 'Beginn planen',
        text: 'Den geplanten Versorgungsbeginn mit allen Beteiligten festlegen.',
      },
    ],
  },
  documents: {
    title: 'Sicherer Austausch von Unterlagen',
    paragraphs: [
      'Medizinische Unterlagen werden ausschließlich über einen abgestimmten sicheren Übermittlungsweg ausgetauscht.',
      'Bitte senden Sie keine Arztbriefe, Befunde oder Pflegegutachten über das Anfrageformular. Den passenden Übermittlungsweg vereinbaren wir mit Ihnen im ersten Gespräch.',
    ],
  },
  services: {
    eyebrow: 'Leistungen',
    title: 'Was wir übernehmen können',
  },
  area: {
    eyebrow: 'Versorgungsgebiet',
    title: 'Wo wir versorgen',
    text: 'Unser ambulantes Versorgungsgebiet umfasst insbesondere Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg und ausgewählte angrenzende Bereiche Neuköllns. Ob eine Versorgung am Wohnort Ihrer Patientin oder Ihres Patienten möglich ist, klären wir im Einzelfall.',
    caption: 'Schematische Darstellung · keine verbindliche flächendeckende Zusage',
  },
  request: {
    eyebrow: 'Überleitungsanfrage',
    title: 'Überleitung anfragen',
    text: 'Nennen Sie uns Ansprechperson, Kontaktweg und Leistungsbereich – unsere Pflegedienstleitung meldet sich zur Abstimmung. Bitte keine Patientendaten oder medizinischen Unterlagen über das Formular senden.',
  },
}
