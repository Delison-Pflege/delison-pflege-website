import type { IconName } from '@/content/site'

/** Homepage copy – taken from the brief (section 03, "Startseite – fertige Texte"). */
export const home = {
  hero: {
    eyebrow: 'Ambulante Pflege in Berlin',
    title: 'Sicher versorgt. Persönlich begleitet.',
    text: 'DELISON steht für individuelle ambulante Pflege und außerklinische Intensivpflege in Berlin. Wir möchten Menschen dort begleiten, wo sie sich am wohlsten fühlen: in ihrem eigenen Zuhause. Dabei verbinden wir fachliche Kompetenz mit Respekt, Menschlichkeit und persönlicher Betreuung.',
    badge: {
      title: 'Persönliche Ansprechpartner',
      text: 'Wir besprechen Ihren Bedarf individuell mit Ihnen.',
    },
  },
  services: {
    eyebrow: 'Unsere Leistungen',
    title: 'Pflege, die sich nach Ihrem Bedarf richtet',
    // From the DELISON flier
    detailTitle: 'Unsere Leistungen im Detail',
    detailText: 'Individuelle Pflege und Unterstützung – zuverlässig, persönlich und nah.',
  },
  values: {
    eyebrow: 'Was uns wichtig ist',
    title: 'Verlässlich, bedarfsgerecht und menschlich',
    more: 'Mehr über DELISON',
    text: 'Persönliche Ansprechpartner, respektvoller Umgang, nachvollziehbare Pflegeplanung und eine enge Zusammenarbeit mit Angehörigen, Ärzten und weiteren Beteiligten. Unser Anspruch ist eine verlässliche, bedarfsgerechte Versorgung.',
    items: [
      {
        icon: 'user',
        title: 'Persönliche Ansprechpartner',
        text: 'Feste Kontaktpersonen, die Ihre Situation kennen.',
      },
      {
        icon: 'heart',
        title: 'Respektvoller Umgang',
        text: 'Würde, Selbstbestimmung und Ihre Lebensgewohnheiten zählen.',
      },
      {
        icon: 'clip',
        title: 'Nachvollziehbare Pflegeplanung',
        text: 'Transparent geplant und mit Ihnen abgestimmt.',
      },
      {
        icon: 'users',
        title: 'Enge Zusammenarbeit',
        text: 'Mit Angehörigen, Ärzten und weiteren Beteiligten.',
      },
    ] satisfies { icon: IconName; title: string; text: string }[],
  },
  steps: {
    eyebrow: 'Ablauf',
    title: 'In wenigen Schritten zur Versorgung',
    items: [
      { title: 'Kontakt aufnehmen', text: 'Telefonisch oder über das Anfrageformular.' },
      {
        title: 'Bedarf besprechen',
        text: 'Wir klären gemeinsam, welche Unterstützung Sie benötigen.',
      },
      { title: 'Voraussetzungen klären', text: 'Verordnung, Pflegegrad und Kostenübernahme.' },
      { title: 'Versorgung beginnen', text: 'Individuell geplant – bei verfügbarer Kapazität.' },
    ],
    note: 'Eine Anfrage ist unverbindlich. Eine Versorgungszusage erfolgt erst nach persönlicher Abstimmung und Prüfung der Voraussetzungen.',
  },
  area: {
    eyebrow: 'Versorgungsgebiet',
    title: 'Pflege in Ihrer Nähe',
    text: 'Unser ambulantes Versorgungsgebiet umfasst insbesondere Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg und ausgewählte angrenzende Bereiche Neuköllns. Ob eine Versorgung an Ihrem Wohnort möglich ist, klären wir gerne persönlich.',
    cta: 'Versorgung an meinem Wohnort klären',
    caption: 'Schematische Darstellung · keine verbindliche flächendeckende Zusage',
  },
  career: {
    eyebrow: 'Karriere',
    title: 'Gemeinsam Pflege gestalten',
    text: 'Sie möchten Ihre Fachkompetenz in einem neuen Pflegedienst einbringen? Lernen Sie DELISON kennen und entdecken Sie Ihre beruflichen Möglichkeiten.',
    note: 'Kurzbewerbung in wenigen Minuten – ohne Anschreiben, ohne Lebenslauf.',
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Wir sind für Sie da',
    text: 'Sie haben Fragen zu unseren Leistungen oder möchten eine Versorgung anfragen? Wir besprechen die nächsten Schritte persönlich mit Ihnen.',
  },
}
