import type { IconName } from '@/content/site'

/**
 * Über uns – copy from the brief (section 06, "Über uns"), plus DELISON's own flier lines
 * (marked "flier"). Rule: no invented years of experience, references or certificates.
 */
export const ueberUns = {
  meta: {
    title: 'Über uns – Ambulanter Pflegedienst in Berlin | DELISON',
    description:
      'DELISON Pflegedienst GmbH: ambulante Pflege und außerklinische Intensivpflege in Berlin – mit Würde, Fachlichkeit und persönlicher Nähe. Lernen Sie uns kennen.',
  },
  hero: {
    eyebrow: 'Über uns',
    title: 'DELISON – Pflege mit Verantwortung',
    cta: 'Kontakt aufnehmen',
    ctaSecondary: 'Karriere bei DELISON',
    text: 'DELISON Pflegedienst GmbH ist ein neu gegründetes Pflegeunternehmen in Berlin. Unser Ziel ist es, professionelle ambulante Pflege mit persönlicher Nähe und einer verantwortungsvollen Organisation zu verbinden. Im Mittelpunkt stehen die individuellen Bedürfnisse der Menschen, die uns ihre Versorgung anvertrauen.',
  },
  claim: {
    label: 'Unser Leitsatz',
    // flier
    title: 'Sicher versorgt. Persönlich begleitet.',
    line: 'Individuell. Menschlich. Nah.',
  },
  values: {
    eyebrow: 'Unsere Werte',
    title: 'Wofür wir stehen',
    items: [
      {
        icon: 'heart',
        title: 'Würde und Selbstbestimmung',
        text: 'Wir respektieren persönliche Entscheidungen und Lebensgewohnheiten.',
      },
      {
        icon: 'award',
        title: 'Fachlichkeit',
        text: 'Wir legen Wert auf qualifiziertes Personal, strukturierte Einarbeitung und kontinuierliche Weiterentwicklung.',
      },
      {
        icon: 'users',
        title: 'Zusammenarbeit',
        text: 'Wir fördern einen offenen Austausch mit Patienten, Angehörigen und professionellen Partnern.',
      },
      {
        icon: 'clip',
        title: 'Verantwortung',
        text: 'Wir planen Versorgung nachvollziehbar und orientieren uns an den geltenden Qualitätsanforderungen.',
      },
    ] satisfies { icon: IconName; title: string; text: string }[],
  },
  band: {
    label: 'Unser Anspruch',
    // flier
    items: [
      { icon: 'heart', label: 'Mit Herz' },
      { icon: 'award', label: 'Kompetenz' },
      { icon: 'home', label: 'Fürsorge' },
    ] satisfies { icon: IconName; label: string }[],
    slogan: ['Professionelle Pflege.', 'Mehr Lebensqualität. Zuhause.'],
  },
  team: {
    eyebrow: 'Unser Team',
    title: 'Ihre Ansprechpartner',
    text: 'Persönliche Ansprechpartner sind uns wichtig. Lernen Sie die Menschen kennen, die bei DELISON Verantwortung tragen.',
  },
  area: {
    eyebrow: 'Versorgungsgebiet',
    title: 'Für Sie da im Osten und Südosten Berlins',
    text: 'Unser ambulantes Versorgungsgebiet umfasst insbesondere Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg und ausgewählte angrenzende Bereiche Neuköllns. Ob eine Versorgung an Ihrem Wohnort möglich ist, klären wir gerne persönlich.',
    caption: 'Schematische Darstellung · keine verbindliche flächendeckende Zusage',
  },
  cta: {
    title: 'Lernen Sie uns kennen',
    button: 'Kontakt aufnehmen',
    text: 'Sie haben Fragen zu unseren Leistungen oder möchten Teil des Teams werden? Wir freuen uns auf das Gespräch.',
  },
}
