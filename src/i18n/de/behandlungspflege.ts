/**
 * Häusliche Krankenpflege / Behandlungspflege (SGB V) – copy from the brief (section 05);
 * the intro line under the services is the DELISON flier's wording.
 *
 * EDITORIAL RULES (brief): examples are not blanket promises; special services only after
 * confirmed qualification and contract situation.
 */
export const behandlungspflege = {
  meta: {
    title: 'Häusliche Krankenpflege Berlin | DELISON',
    description:
      'Behandlungspflege nach ärztlicher Verordnung im eigenen Zuhause: Medikamentengabe, Injektionen, Wundversorgung und mehr. DELISON Pflegedienst in Berlin.',
  },
  hero: {
    eyebrow: 'Leistungen · Nach SGB V',
    title: 'Häusliche Krankenpflege und Behandlungspflege',
    cta: 'Behandlungspflege anfragen',
    ctaSecondary: 'So läuft es ab',
    text: 'Medizinisch notwendige pflegerische Maßnahmen können unter bestimmten Voraussetzungen zu Hause erbracht werden. Wir richten die Behandlungspflege an der ärztlichen Verordnung und den individuellen Anforderungen aus.',
  },
  facts: {
    title: 'Auf einen Blick',
    items: [
      'Auf Grundlage der ärztlichen Verordnung',
      'Leistungen nach SGB V',
      'Im eigenen Zuhause',
      'Genehmigung der Krankenkasse, soweit erforderlich',
    ],
  },
  services: {
    eyebrow: 'Mögliche Leistungen nach SGB V',
    title: 'Was die Behandlungspflege umfassen kann',
    // flier
    intro:
      'Medikamentengabe, Injektionen, Wundversorgung und weitere medizinische Leistungen nach ärztlicher Verordnung.',
    items: [
      'Medikamentengabe',
      'Injektionen',
      'Blutzuckermessung',
      'Wundversorgung und Verbandswechsel',
      'Kompressionsversorgung',
      'Weitere verordnete Maßnahmen',
    ],
    note: 'Im Rahmen der fachlichen und vertraglichen Voraussetzungen.',
  },
  process: {
    eyebrow: 'Ablauf',
    title: 'Von der Verordnung zur Versorgung',
    steps: [
      {
        title: 'Ärztliche Verordnung',
        text: 'Ihre Ärztin oder Ihr Arzt verordnet die häusliche Krankenpflege.',
      },
      {
        title: 'Genehmigung klären',
        text: 'Soweit erforderlich, wird die Genehmigung der Krankenkasse eingeholt.',
      },
      {
        title: 'Versorgung zu Hause',
        text: 'Wir erbringen die verordneten Maßnahmen bei Ihnen zu Hause.',
      },
    ],
  },
  costs: {
    eyebrow: 'Kosten',
    title: 'Verordnung und Kostenübernahme',
    paragraphs: [
      'Die Versorgung wird auf Grundlage der ärztlichen Verordnung und der geltenden leistungsrechtlichen Voraussetzungen abgestimmt.',
      'Soweit erforderlich, ist die Genehmigung der Krankenkasse einzuholen.',
    ],
  },
  request: {
    title: 'Behandlungspflege anfragen',
    text: 'Sie haben eine Verordnung erhalten oder möchten wissen, ob häusliche Krankenpflege für Sie infrage kommt? Wir melden uns persönlich. Bitte senden Sie die Verordnung nicht über das Formular.',
  },
}
