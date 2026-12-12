/**
 * German texts shared across the site: navigation, services, forms, interface labels.
 * This is the reference dictionary – every other language must provide the same keys
 * (enforced by TypeScript via the `Dictionary` type).
 */
export const common = {
  meta: {
    siteTitle: 'DELISON Pflegedienst Berlin | Ambulante Pflege & Intensivpflege',
    siteDescription:
      'DELISON Pflegedienst in Berlin – individuelle häusliche Pflege, Behandlungspflege und außerklinische Intensivpflege. Persönlich Kontakt aufnehmen.',
  },
  claim: 'Sicher versorgt. Persönlich begleitet.',
  footerTagline: 'Ambulante Pflege und außerklinische Intensivpflege in Berlin.',

  nav: {
    home: 'Startseite',
    services: 'Leistungen',
    about: 'Über uns',
    career: 'Karriere',
    contact: 'Kontakt',
    partners: 'Für Kliniken & Partner',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
  },

  /** The three service pages */
  services: {
    intensivpflege: {
      label: 'Außerklinische Intensivpflege',
      tag: '1:1-Versorgung',
      teaser:
        'Individuelle 1:1-Versorgung für Menschen mit intensivpflegerischem Bedarf im häuslichen Umfeld. Gemeinsam mit den Beteiligten richten wir die Versorgung am persönlichen Bedarf aus.',
    },
    haeuslichePflege: {
      label: 'Häusliche Pflege',
      tag: 'Nach SGB XI',
      teaser:
        'Unterstützung im Alltag und bei der körperbezogenen Pflege, damit Selbstständigkeit und Lebensqualität möglichst lange erhalten bleiben.',
    },
    behandlungspflege: {
      label: 'Behandlungspflege',
      tag: 'Nach SGB V',
      teaser:
        'Ärztlich verordnete pflegerische Maßnahmen im häuslichen Umfeld – abgestimmt auf den individuellen Bedarf und die medizinischen Vorgaben.',
    },
  },

  /** The six services as on the DELISON flier */
  serviceDetails: {
    behandlung: {
      title: 'Behandlungspflege',
      text: 'Medikamentengabe, Injektionen, Wundversorgung und weitere medizinische Leistungen nach ärztlicher Verordnung.',
    },
    koerper: {
      title: 'Körperbezogene Pflegemaßnahmen',
      text: 'Unterstützung bei Körperpflege, An- und Auskleiden, Mobilität und der täglichen Versorgung.',
    },
    betreuung: {
      title: 'Betreuung & Entlastung',
      text: 'Gesellschaft, Aktivierung und individuelle Unterstützung zur Entlastung im Alltag.',
    },
    haushalt: {
      title: 'Hauswirtschaftliche Unterstützung',
      text: 'Hilfe beim Einkaufen, Kochen, Reinigen, Wäsche und weiteren Aufgaben im Haushalt.',
    },
    aki: {
      title: 'Außerklinische Intensivpflege',
      text: 'Individuelle 1:1-Versorgung im eigenen Zuhause – professionell, sicher und persönlich.',
    },
    beratung: {
      title: 'Persönliche Beratung',
      text: 'Individuelle Erstberatung und Unterstützung rund um Pflege, Versorgung und mögliche Leistungen.',
    },
  },

  /** Districts of the service area (place names stay German) */
  serviceAreas: [
    'Lichtenberg',
    'Marzahn',
    'Hellersdorf',
    'Adlershof',
    'Köpenick',
    'Friedrichshagen',
    'Altglienicke',
    'Baumschulenweg',
    'Rudow',
    'Teile Neuköllns',
  ],
  areaMap: {
    label: 'Schematische Darstellung des Versorgungsgebiets im Osten und Südosten Berlins',
    neukoelln: 'Neukölln (Teile)',
  },

  /** Job profiles (texts only – which ones are open is set in src/content/site.ts) */
  jobs: {
    pfkAmbulant: {
      title: 'Pflegefachkraft (m/w/d)',
      area: 'Ambulante Pflege',
      description:
        'Durchführung und Dokumentation pflegerischer Maßnahmen, Zusammenarbeit mit Patienten und Angehörigen.',
      requirements: ['Anerkannte pflegerische Berufsausbildung', 'Führerschein je nach Einsatz'],
    },
    pfkIntensiv: {
      title: 'Pflegefachkraft (m/w/d)',
      area: 'Außerklinische Intensivpflege',
      description: 'Individuelle Versorgung von Menschen mit intensivpflegerischem Bedarf.',
      requirements: [
        'Anerkannte pflegerische Berufsausbildung',
        'Für den Einsatz erforderliche AKI-Qualifikation bzw. bestätigte Qualifizierungsmöglichkeit',
      ],
    },
    pflegehilfe: {
      title: 'Pflegehilfskraft (m/w/d)',
      area: 'Ambulante Pflege',
      description:
        'Unterstützung bei vereinbarten Pflege- und Alltagsmaßnahmen entsprechend Qualifikation und Anleitung.',
      requirements: [] as string[],
    },
  },

  teamRoles: {
    gf: 'Geschäftsführung',
    pdl: 'Pflegedienstleitung',
    stvPdl: 'Stellvertretende Pflegedienstleitung',
  },

  options: {
    requestService: {
      intensivpflege: 'Außerklinische Intensivpflege',
      haeuslichePflege: 'Häusliche Pflege',
      behandlungspflege: 'Behandlungspflege',
      allgemein: 'Allgemeine Anfrage',
    },
    applicationArea: {
      pfkAmbulant: 'Pflegefachkraft – ambulante Pflege',
      pfkIntensiv: 'Pflegefachkraft – außerklinische Intensivpflege',
      pflegehilfe: 'Pflegehilfskraft – ambulante Pflege',
      initiativ: 'Initiativbewerbung',
    },
  },

  ui: {
    skipLink: 'Zum Inhalt springen',
    logoLabel: 'DELISON Pflegedienst – zur Startseite',
    logoSubline: 'Pflegedienst',
    logoSublineFooter: 'Pflegedienst GmbH',
    mainNav: 'Hauptnavigation',
    mobileNav: 'Mobile Navigation',
    menu: 'Menü',
    close: 'Schließen',
    call: 'Anrufen',
    callNumber: 'Anrufen:',
    requestCare: 'Versorgung anfragen',
    apply: 'Jetzt bewerben',
    learnMore: 'Mehr erfahren',
    about: 'über',
    step: 'Schritt',
    breadcrumb: 'Brotkrumen-Navigation',
    language: 'Sprache wählen',
    footerServices: 'Leistungen',
    footerCompany: 'DELISON',
    footerContact: 'Kontakt',
    footerLegal: 'Rechtliches',
    contact: {
      phone: 'Telefon',
      fax: 'Fax',
      email: 'E-Mail',
      address: 'Anschrift',
      officeHours: 'Bürozeiten',
      showMap: 'Auf der Karte anzeigen',
      mapNewTab: '(öffnet OpenStreetMap in neuem Tab)',
    },
    emergency:
      'Dieses Kontaktformular ist nicht für medizinische Notfälle bestimmt. Wählen Sie bei lebensbedrohlichen Notfällen die 112.',
    otherServices: {
      eyebrow: 'Weitere Leistungen',
      title: 'Auch das gehört zu DELISON',
    },
    requestEyebrow: 'Anfrage',
    yourRequest: 'Ihre Anfrage',
    examples: 'Beispiele',
    districtsLabel: 'Stadtteile im Versorgungsgebiet',
    servicesListLabel: 'Unsere Leistungen',
    jobProfilesLabel: 'Unsere Stellenprofile',
  },

  forms: {
    common: {
      optional: '(optional)',
      required: 'Pflichtfelder sind mit * markiert.',
      choose: 'Bitte wählen',
      contact: 'Telefon oder E-Mail',
      privacyLinkPrefix: 'Hinweise zum Datenschutz finden Sie in unserer',
      privacyLink: 'Datenschutzerklärung',
      sending: 'Wird gesendet …',
      errorSummary: 'Bitte prüfen Sie Ihre Angaben.',
      errorContactMissing: 'Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse an.',
      errorContactInvalid: 'Bitte geben Sie eine gültige Telefonnummer oder E-Mail-Adresse an.',
    },
    request: {
      title: 'Versorgung anfragen',
      intro: 'Unverbindlich – wir melden uns persönlich bei Ihnen.',
      requesterLegend: 'Ich frage an als',
      requesterPrivate: 'Betroffene/r oder Angehörige/r',
      requesterPartner: 'Klinik oder Partner',
      name: 'Name',
      service: 'Gewünschter Leistungsbereich',
      postalCode: 'Postleitzahl',
      callbackTime: 'Rückrufzeit',
      callbackPlaceholder: 'z. B. vormittags',
      privacyNotice:
        'Bitte übermitteln Sie über dieses Formular keine medizinischen Unterlagen oder vertraulichen Gesundheitsdaten.',
      noCommitment: 'Mit dem Absenden ist noch keine Versorgungszusage verbunden.',
      submit: 'Anfrage senden',
      successTitle: 'Anfrage gesendet',
      success:
        'Vielen Dank für Ihre Anfrage. Wir melden uns persönlich bei Ihnen. Eine Versorgungszusage ist damit noch nicht verbunden.',
      errorRequester: 'Bitte wählen Sie aus, als wer Sie anfragen.',
      errorName: 'Bitte geben Sie Ihren Namen an.',
      errorService: 'Bitte wählen Sie einen Leistungsbereich.',
      errorPostalCode: 'Bitte geben Sie eine fünfstellige Postleitzahl an.',
      errorRateLimit:
        'Sie haben in kurzer Zeit mehrere Anfragen gesendet. Bitte versuchen Sie es später erneut oder rufen Sie uns an.',
      errorSend:
        'Ihre Anfrage konnte gerade nicht übermittelt werden. Bitte versuchen Sie es später erneut oder nehmen Sie telefonisch Kontakt mit uns auf.',
    },
    application: {
      title: 'Ihre Kurzbewerbung',
      firstName: 'Vorname',
      lastName: 'Nachname',
      area: 'Gewünschter Tätigkeitsbereich',
      qualification: 'Qualifikation',
      qualificationPlaceholder: 'z. B. Pflegefachfrau/-mann',
      startDate: 'Eintrittstermin',
      startDatePlaceholder: 'z. B. ab Februar',
      privacyNotice:
        'Bitte machen Sie keine Angaben zu Gesundheit, Religion oder Familienstand – diese benötigen wir nicht.',
      noDocuments: 'Kein Anschreiben, kein Lebenslauf erforderlich.',
      submit: 'Bewerbung senden',
      successTitle: 'Bewerbung gesendet',
      success:
        'Vielen Dank für Ihre Bewerbung. Wir melden uns über die von Ihnen angegebenen Kontaktdaten.',
      errorFirstName: 'Bitte geben Sie Ihren Vornamen an.',
      errorLastName: 'Bitte geben Sie Ihren Nachnamen an.',
      errorArea: 'Bitte wählen Sie einen Tätigkeitsbereich.',
      errorRateLimit:
        'Sie haben in kurzer Zeit mehrere Bewerbungen gesendet. Bitte versuchen Sie es später erneut.',
      errorSend:
        'Ihre Bewerbung konnte gerade nicht übermittelt werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an.',
    },
  },

  notFound: {
    metaTitle: 'Seite nicht gefunden',
    eyebrow: 'Fehler 404',
    title: 'Diese Seite gibt es leider nicht',
    text: 'Vielleicht hat sich die Adresse geändert oder es hat sich ein Tippfehler eingeschlichen. Hier finden Sie schnell weiter:',
    home: 'Zur Startseite',
  },

  legal: {
    imprintTitle: 'Impressum',
    privacyTitle: 'Datenschutzerklärung',
    imprintDescription: 'Impressum der DELISON Pflegedienst GmbH, Berlin.',
    privacyDescription: 'Datenschutzerklärung der DELISON Pflegedienst GmbH, Berlin.',
    /** Shown above the German legal text in every other language (empty in German) */
    germanOnly: '',
  },
}
