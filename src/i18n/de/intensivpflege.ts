/**
 * Außerklinische Intensivpflege – copy from the brief, section 04.
 *
 * EDITORIAL RULES (brief):
 * - Do NOT claim an existing AKI approval under § 132l SGB V until DELISON confirms it.
 * - Listed services are examples, not blanket promises ("jeweils entsprechend Verordnung …").
 * - No 24/7 promise without prescription, approval and staffing capacity.
 */
export const intensivpflege = {
  meta: {
    title: 'Außerklinische Intensivpflege Berlin | DELISON',
    description:
      'Individuelle außerklinische 1:1-Intensivpflege im häuslichen Umfeld. Versorgungsbedarf und mögliche Überleitung mit DELISON besprechen.',
  },
  hero: {
    eyebrow: 'Leistungen · 1:1-Versorgung',
    title: 'Außerklinische Intensivpflege in Berlin',
    cta: 'Intensivpflege anfragen',
    ctaSecondary: 'Überleitung besprechen',
    text: 'Ein intensivpflegerischer Bedarf verändert das Leben von Betroffenen und ihren Angehörigen. Unser Konzept der individuellen 1:1-Versorgung verfolgt das Ziel, eine bedarfsgerechte Pflege im vertrauten häuslichen Umfeld zu ermöglichen.',
  },
  facts: {
    title: 'Auf einen Blick',
    items: [
      'Individuelle 1:1-Versorgung im eigenen Zuhause',
      'Umfang nach festgestelltem Bedarf und genehmigter Versorgung',
      'Begleitete Überleitung aus Klinik oder Rehabilitation',
      'Voraussetzungen nach § 37c SGB V, Kostenklärung mit der Krankenkasse',
    ],
  },
  audience: {
    eyebrow: 'Für wen',
    title: 'Für wen kommt die Versorgung infrage?',
    text: 'Für Menschen mit ärztlich festgestelltem außerklinischem Intensivpflegebedarf, beispielsweise bei invasiver oder nichtinvasiver Beatmung oder komplexem Atemwegsmanagement.',
    examples: ['Invasive Beatmung', 'Nichtinvasive Beatmung', 'Komplexes Atemwegsmanagement'],
    note: 'Die konkrete Eignung wird individuell geprüft.',
  },
  services: {
    eyebrow: 'Mögliche Leistungen',
    title: 'Was die Versorgung umfassen kann',
    items: [
      'Überwachung des Gesundheitszustands',
      'Beatmungsmanagement',
      'Trachealkanülenmanagement',
      'Sekretmanagement',
      'Ärztlich verordnete Maßnahmen',
      'Pflegerische Unterstützung',
      'Strukturiertes Notfallmanagement',
    ],
    note: 'Jeweils entsprechend Verordnung, Qualifikation und individuellem Versorgungsplan.',
  },
  oneToOne: {
    eyebrow: 'Individuelle 1:1-Versorgung',
    title: 'Betreuung im eigenen Zuhause',
    cardCaption: 'Individuelle Versorgung im eigenen Zuhause',
    paragraphs: [
      'Die Betreuung erfolgt im eigenen Zuhause. Der erforderliche zeitliche Umfang richtet sich nach dem festgestellten Bedarf und der genehmigten Versorgung.',
      'Eine Versorgung rund um die Uhr ist bei entsprechender Verordnung, Genehmigung und personeller Kapazität möglich.',
    ],
  },
  transition: {
    eyebrow: 'Überleitung',
    title: 'Überleitung aus Klinik oder Rehabilitation',
    cta: 'Überleitung anfragen',
    text: 'Wir möchten den Übergang in die häusliche Versorgung gemeinsam mit dem Entlassmanagement, behandelnden Ärzten, Angehörigen und weiteren Leistungserbringern vorbereiten.',
    steps: [
      {
        title: 'Voraussetzungen klären',
        text: 'Medizinische und leistungsrechtliche Grundlagen gemeinsam prüfen.',
      },
      {
        title: 'Hilfsmittel abstimmen',
        text: 'Benötigte Hilfsmittel für das häusliche Umfeld vorbereiten.',
      },
      { title: 'Personal planen', text: 'Die 1:1-Versorgung personell planen.' },
      { title: 'Beginn abstimmen', text: 'Den Versorgungsbeginn mit allen Beteiligten festlegen.' },
    ],
    partnerNote:
      'Sie sind Klinik, Sozialdienst oder Entlassmanagement? Wählen Sie im Anfrageformular „Klinik oder Partner“. Medizinische Unterlagen tauschen wir ausschließlich über einen abgestimmten sicheren Übermittlungsweg aus.',
  },
  costs: {
    eyebrow: 'Kosten',
    title: 'Kosten und Voraussetzungen',
    paragraphs: [
      'Außerklinische Intensivpflege setzt insbesondere die medizinischen und leistungsrechtlichen Voraussetzungen nach § 37c SGB V voraus.',
      'Die Kostenübernahme und der konkrete Umfang sind mit der zuständigen Krankenkasse zu klären. Eine verbindliche Zusage erfolgt erst nach Prüfung.',
    ],
  },
  request: {
    eyebrow: 'Anfrage',
    title: 'Intensivpflege anfragen',
    text: 'Schildern Sie uns kurz Ihr Anliegen – wir melden uns persönlich und besprechen die nächsten Schritte. Bitte senden Sie über das Formular keine medizinischen Unterlagen.',
  },
}
