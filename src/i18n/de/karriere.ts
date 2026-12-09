import type { IconName } from '@/content/site'

/**
 * Karriere – copy from the brief, section 07 ("Karriere und Bewerbungen").
 * Rules: no pay/hours/holiday promises before DELISON approves actual conditions; no listing of
 * unfilled or unapproved positions as open; no questions about health, religion or family status.
 */
export const karriere = {
  meta: {
    title: 'Pflege Jobs Berlin | Karriere bei DELISON',
    description:
      'Berufliche Perspektiven in der ambulanten Pflege und außerklinischen Intensivpflege in Berlin. Lernen Sie DELISON kennen.',
  },
  hero: {
    eyebrow: 'Karriere',
    title: 'Gemeinsam Pflege gestalten',
    ctaSecondary: 'Stellenprofile ansehen',
    text: 'Sie suchen eine berufliche Perspektive, in der fachliche Kompetenz und menschlicher Umgang zählen? Bei DELISON möchten wir ein Team aufbauen, das Verantwortung übernimmt und Pflege gemeinsam weiterentwickelt.',
  },
  facts: {
    title: 'Ihre Bewerbung',
    items: [
      'Kurzbewerbung in wenigen Minuten',
      'Kein Anschreiben, kein Lebenslauf erforderlich',
      'Ambulante Pflege und außerklinische Intensivpflege',
      'Rückmeldung über Ihre angegebenen Kontaktdaten',
    ],
  },
  profiles: {
    eyebrow: 'Unsere Stellenprofile',
    title: 'Wo Sie sich einbringen können',
    openBadge: 'Offene Stelle',
    requirementsLabel: 'Voraussetzungen',
    cta: 'Für dieses Profil bewerben',
  },
  benefits: {
    eyebrow: 'Was wir bieten möchten',
    title: 'Ein Team, in dem Sie gut ankommen',
    items: [
      {
        icon: 'clip',
        title: 'Strukturierte Einarbeitung',
        text: 'Ein geplanter Start in Ihre neuen Aufgaben.',
      },
      {
        icon: 'user',
        title: 'Persönliche Ansprechpartner',
        text: 'Feste Ansprechpersonen für Ihre Fragen.',
      },
      {
        icon: 'check',
        title: 'Fachliche Entwicklung',
        text: 'Raum, sich fachlich weiterzuentwickeln.',
      },
      {
        icon: 'heart',
        title: 'Respektvolle Zusammenarbeit',
        text: 'Ein wertschätzender Umgang im Team.',
      },
    ] satisfies { icon: IconName; title: string; text: string }[],
  },
  process: {
    eyebrow: 'So bewerben Sie sich',
    title: 'In drei Schritten zu DELISON',
    steps: [
      { title: 'Stellenprofil wählen', text: 'Wählen Sie den Bereich, der zu Ihnen passt.' },
      {
        title: 'Kurzbewerbung senden',
        text: 'Nur wenige Angaben – ohne Anschreiben und Lebenslauf.',
      },
      {
        title: 'Rückmeldung erhalten',
        text: 'Wir melden uns über die von Ihnen angegebenen Kontaktdaten.',
      },
    ],
  },
  form: {
    eyebrow: 'Kurzbewerbung',
    title: 'Jetzt bewerben',
    text: 'Sie brauchen kein Anschreiben und keinen Lebenslauf. Ein paar Angaben genügen – alles Weitere besprechen wir persönlich.',
    callUs: 'Lieber persönlich? Rufen Sie uns an:',
  },
}
