import type { IconName } from '@/content/site'

/**
 * Häusliche Pflege (SGB XI) – copy from the brief (section 05) combined with the service
 * descriptions from the DELISON flier (verbatim, marked "flier").
 *
 * EDITORIAL RULES (brief): examples are not blanket promises; scope follows the agreed
 * service contract ("im vereinbarten Leistungsumfang"). Publish special services only after
 * confirmed qualification and contract situation.
 */
export const haeuslichePflege = {
  meta: {
    title: 'Ambulanter Pflegedienst Berlin | DELISON',
    description:
      'Häusliche Pflege nach SGB XI in Berlin – Treptow-Köpenick, Marzahn-Hellersdorf und Lichtenberg: Körperpflege, Betreuung und hauswirtschaftliche Unterstützung im eigenen Zuhause. Jetzt persönlich beraten lassen.',
  },
  hero: {
    eyebrow: 'Leistungen · Nach SGB XI',
    title: 'Häusliche Pflege in Berlin',
    cta: 'Häusliche Pflege anfragen',
    ctaSecondary: 'Persönlich beraten lassen',
    text: 'Wir möchten pflegebedürftige Menschen dabei unterstützen, ihren Alltag im eigenen Zuhause möglichst selbstbestimmt zu gestalten. Die Pflege orientiert sich an persönlichen Bedürfnissen, vorhandenen Fähigkeiten und der individuellen Lebenssituation.',
  },
  facts: {
    title: 'Auf einen Blick',
    items: [
      'Unterstützung im eigenen Zuhause',
      'Leistungen nach SGB XI',
      'Je nach Pflegegrad über die Pflegeversicherung',
      'Mögliche Eigenanteile besprechen wir vor Vertragsabschluss',
    ],
  },
  services: {
    eyebrow: 'Leistungen nach SGB XI',
    title: 'Unterstützung, die zu Ihrem Alltag passt',
    items: [
      {
        icon: 'care',
        title: 'Körperbezogene Pflegemaßnahmen',
        // flier
        text: 'Unterstützung bei Körperpflege, An- und Auskleiden, Mobilität und der täglichen Versorgung.',
        // brief
        points: ['Körperpflege', 'An- und Auskleiden', 'Mobilität', 'Nahrungsaufnahme'],
      },
      {
        icon: 'users',
        title: 'Betreuung & Entlastung',
        text: 'Gesellschaft, Aktivierung und individuelle Unterstützung zur Entlastung im Alltag.',
        points: [
          'Pflegerische Betreuungsmaßnahmen',
          'Gesellschaft und Aktivierung',
          'Entlastung im Alltag',
        ],
      },
      {
        icon: 'home',
        title: 'Hauswirtschaftliche Unterstützung',
        text: 'Hilfe beim Einkaufen, Kochen, Reinigen, Wäsche und weiteren Aufgaben im Haushalt.',
        points: ['Einkaufen', 'Kochen', 'Reinigen', 'Wäsche'],
      },
    ] satisfies { icon: IconName; title: string; text: string; points: string[] }[],
    note: 'Die Leistungen erbringen wir im vereinbarten Leistungsumfang. Welche Unterstützung für Sie infrage kommt, besprechen wir gemeinsam.',
  },
  financing: {
    eyebrow: 'Pflegegrad und Finanzierung',
    title: 'Was übernimmt die Pflegeversicherung?',
    paragraphs: [
      'Je nach Pflegegrad und persönlichen Voraussetzungen können Leistungen der Pflegeversicherung in Anspruch genommen werden.',
      'Wir besprechen den Bedarf, mögliche Leistungen und gegebenenfalls entstehende Eigenanteile vor Vertragsabschluss.',
    ],
  },
  consultation: {
    // flier
    title: 'Persönliche Beratung',
    text: 'Individuelle Erstberatung und Unterstützung rund um Pflege, Versorgung und mögliche Leistungen.',
    cta: 'Beratung anfragen',
  },
  request: {
    title: 'Häusliche Pflege anfragen',
    text: 'Erzählen Sie uns kurz, wobei Sie Unterstützung wünschen – wir melden uns persönlich und besprechen die nächsten Schritte. Bitte senden Sie über das Formular keine medizinischen Unterlagen.',
  },
}
