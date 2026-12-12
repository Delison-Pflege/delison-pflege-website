import type { Dictionary } from './dictionaries'

/**
 * Română (Romanian, with ș and ț). Translated from the German reference (src/i18n/de/).
 * German official terms are kept in brackets. Native-speaker review recommended before launch.
 */
export const ro: Dictionary = {
  meta: {
    siteTitle: 'DELISON serviciu de îngrijire Berlin | Îngrijire la domiciliu și intensivă',
    siteDescription:
      'DELISON serviciu de îngrijire în Berlin – îngrijire individuală la domiciliu, îngrijire medicală și îngrijire intensivă ambulatorie. Contactați-ne personal.',
  },
  claim: 'În siguranță. Însoțiți personal.',
  footerTagline: 'Îngrijire la domiciliu și îngrijire intensivă ambulatorie în Berlin.',

  nav: {
    home: 'Acasă',
    services: 'Servicii',
    about: 'Despre noi',
    career: 'Carieră',
    contact: 'Contact',
    partners: 'Pentru spitale și parteneri',
    imprint: 'Date legale',
    privacy: 'Protecția datelor',
  },

  services: {
    intensivpflege: {
      label: 'Îngrijire intensivă ambulatorie',
      tag: 'Îngrijire unu la unu',
      teaser:
        'Îngrijire individuală unu la unu la domiciliu pentru persoanele care au nevoie de îngrijire intensivă. Împreună cu toți cei implicați, adaptăm îngrijirea la nevoile personale.',
    },
    haeuslichePflege: {
      label: 'Îngrijire la domiciliu',
      tag: 'Conform SGB XI',
      teaser:
        'Sprijin în viața de zi cu zi și la îngrijirea corporală, pentru ca independența și calitatea vieții să se păstreze cât mai mult timp.',
    },
    behandlungspflege: {
      label: 'Îngrijire medicală',
      tag: 'Conform SGB V',
      teaser:
        'Măsuri de îngrijire prescrise de medic, la domiciliu – adaptate nevoilor individuale și indicațiilor medicale.',
    },
  },

  serviceDetails: {
    behandlung: {
      title: 'Îngrijire medicală',
      text: 'Administrarea medicamentelor, injecții, îngrijirea rănilor și alte servicii medicale conform prescripției medicului.',
    },
    koerper: {
      title: 'Îngrijire corporală',
      text: 'Ajutor la igiena personală, îmbrăcare și dezbrăcare, mobilitate și îngrijirea de zi cu zi.',
    },
    betreuung: {
      title: 'Însoțire și sprijin',
      text: 'Companie, activare și sprijin individual pentru o viață de zi cu zi mai ușoară.',
    },
    haushalt: {
      title: 'Ajutor în gospodărie',
      text: 'Ajutor la cumpărături, gătit, curățenie, spălatul rufelor și alte treburi casnice.',
    },
    aki: {
      title: 'Îngrijire intensivă ambulatorie',
      text: 'Îngrijire individuală unu la unu în propria locuință – competent, sigur și personal.',
    },
    beratung: {
      title: 'Consiliere personală',
      text: 'Consiliere inițială individuală și sprijin privind îngrijirea, asistența și drepturile posibile.',
    },
  },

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
    'Părți din Neukölln',
  ],
  areaMap: {
    label: 'Reprezentare schematică a zonei deservite în estul și sud-estul Berlinului',
    neukoelln: 'Neukölln (parțial)',
  },

  jobs: {
    pfkAmbulant: {
      title: 'Asistent medical (m/f/d)',
      area: 'Îngrijire la domiciliu',
      description:
        'Efectuarea și documentarea măsurilor de îngrijire, colaborarea cu pacienții și familiile acestora.',
      requirements: [
        'Formare recunoscută în domeniul îngrijirii',
        'Permis de conducere, în funcție de post',
      ],
    },
    pfkIntensiv: {
      title: 'Asistent medical (m/f/d)',
      area: 'Îngrijire intensivă ambulatorie',
      description: 'Îngrijirea individuală a persoanelor care au nevoie de îngrijire intensivă.',
      requirements: [
        'Formare recunoscută în domeniul îngrijirii',
        'Calificarea AKI necesară postului sau posibilitatea confirmată de a o obține',
      ],
    },
    pflegehilfe: {
      title: 'Asistent de îngrijire (m/f/d)',
      area: 'Îngrijire la domiciliu',
      description:
        'Sprijin la măsurile de îngrijire stabilite și la sarcinile de zi cu zi, în funcție de calificare și instrucțiuni.',
      requirements: [],
    },
  },

  teamRoles: {
    gf: 'Director general',
    pdl: 'Coordonator/coordonatoare de îngrijire (PDL)',
    stvPdl: 'Coordonator/coordonatoare adjunct(ă) de îngrijire',
  },

  options: {
    requestService: {
      intensivpflege: 'Îngrijire intensivă ambulatorie',
      haeuslichePflege: 'Îngrijire la domiciliu',
      behandlungspflege: 'Îngrijire medicală',
      allgemein: 'Solicitare generală',
    },
    applicationArea: {
      pfkAmbulant: 'Asistent medical – îngrijire la domiciliu',
      pfkIntensiv: 'Asistent medical – îngrijire intensivă ambulatorie',
      pflegehilfe: 'Asistent de îngrijire – îngrijire la domiciliu',
      initiativ: 'Candidatură spontană',
    },
  },

  ui: {
    skipLink: 'Salt la conținut',
    logoLabel: 'DELISON serviciu de îngrijire – la pagina principală',
    logoSubline: 'Serviciu de îngrijire',
    logoSublineFooter: 'Pflegedienst GmbH',
    mainNav: 'Navigare principală',
    mobileNav: 'Navigare mobilă',
    menu: 'Meniu',
    close: 'Închide',
    call: 'Sunați',
    callNumber: 'Sunați:',
    requestCare: 'Solicitați îngrijire',
    apply: 'Aplicați',
    learnMore: 'Aflați mai multe',
    about: 'despre',
    step: 'Pasul',
    breadcrumb: 'Traseu de navigare',
    language: 'Alegeți limba',
    footerServices: 'Servicii',
    footerCompany: 'DELISON',
    footerContact: 'Contact',
    footerLegal: 'Informații legale',
    contact: {
      phone: 'Telefon',
      fax: 'Fax',
      email: 'E-mail',
      address: 'Adresă',
      officeHours: 'Program',
      showMap: 'Afișează pe hartă',
      mapNewTab: '(deschide OpenStreetMap într-o filă nouă)',
    },
    emergency:
      'Acest formular de contact nu este destinat urgențelor medicale. În caz de pericol pentru viață, sunați la 112.',
    otherServices: {
      eyebrow: 'Alte servicii',
      title: 'Și acestea fac parte din DELISON',
    },
    requestEyebrow: 'Solicitare',
    yourRequest: 'Solicitarea dumneavoastră',
    examples: 'Exemple',
    districtsLabel: 'Cartiere din zona deservită',
    servicesListLabel: 'Serviciile noastre',
    jobProfilesLabel: 'Profilurile noastre de post',
  },

  forms: {
    common: {
      optional: '(opțional)',
      required: 'Câmpurile obligatorii sunt marcate cu *.',
      choose: 'Vă rugăm să alegeți',
      contact: 'Telefon sau e-mail',
      privacyLinkPrefix: 'Informații despre protecția datelor găsiți în',
      privacyLink: 'declarația noastră de protecție a datelor',
      sending: 'Se trimite …',
      errorSummary: 'Vă rugăm să verificați datele introduse.',
      errorContactMissing: 'Vă rugăm să introduceți un număr de telefon sau o adresă de e-mail.',
      errorContactInvalid:
        'Vă rugăm să introduceți un număr de telefon sau o adresă de e-mail valide.',
    },
    request: {
      title: 'Solicitați îngrijire',
      intro: 'Fără obligații – vă contactăm personal.',
      requesterLegend: 'Trimit solicitarea ca',
      requesterPrivate: 'Persoană care are nevoie de îngrijire sau membru al familiei',
      requesterPartner: 'Spital sau partener',
      name: 'Nume',
      service: 'Serviciul dorit',
      postalCode: 'Cod poștal',
      callbackTime: 'Ora preferată pentru apel',
      callbackPlaceholder: 'de ex. dimineața',
      privacyNotice:
        'Vă rugăm să nu trimiteți prin acest formular documente medicale sau date de sănătate confidențiale.',
      noCommitment: 'Prin trimiterea formularului nu se stabilește încă o îngrijire.',
      submit: 'Trimiteți solicitarea',
      successTitle: 'Solicitare trimisă',
      success:
        'Vă mulțumim pentru solicitare. Vă vom contacta personal. Prin aceasta nu se stabilește încă o îngrijire.',
      errorRequester: 'Vă rugăm să alegeți în ce calitate trimiteți solicitarea.',
      errorName: 'Vă rugăm să introduceți numele.',
      errorService: 'Vă rugăm să alegeți un serviciu.',
      errorPostalCode: 'Vă rugăm să introduceți un cod poștal din cinci cifre.',
      errorRateLimit:
        'Ați trimis mai multe solicitări într-un timp scurt. Vă rugăm să încercați din nou mai târziu sau să ne sunați.',
      errorSend:
        'Solicitarea dumneavoastră nu a putut fi trimisă momentan. Vă rugăm să încercați din nou mai târziu sau să ne contactați telefonic.',
    },
    application: {
      title: 'Candidatura dumneavoastră scurtă',
      firstName: 'Prenume',
      lastName: 'Nume',
      area: 'Domeniul de lucru dorit',
      qualification: 'Calificare',
      qualificationPlaceholder: 'de ex. asistent medical',
      startDate: 'Data de început',
      startDatePlaceholder: 'de ex. din februarie',
      privacyNotice:
        'Vă rugăm să nu menționați date despre sănătate, religie sau starea civilă – nu avem nevoie de ele.',
      noDocuments: 'Nu este nevoie de scrisoare de intenție sau CV.',
      submit: 'Trimiteți candidatura',
      successTitle: 'Candidatură trimisă',
      success:
        'Vă mulțumim pentru candidatură. Vă vom contacta prin datele de contact indicate.',
      errorFirstName: 'Vă rugăm să introduceți prenumele.',
      errorLastName: 'Vă rugăm să introduceți numele.',
      errorArea: 'Vă rugăm să alegeți un domeniu de lucru.',
      errorRateLimit:
        'Ați trimis mai multe candidaturi într-un timp scurt. Vă rugăm să încercați din nou mai târziu.',
      errorSend:
        'Candidatura dumneavoastră nu a putut fi trimisă momentan. Vă rugăm să încercați din nou mai târziu sau să ne sunați.',
    },
  },

  notFound: {
    metaTitle: 'Pagina nu a fost găsită',
    eyebrow: 'Eroare 404',
    title: 'Din păcate, această pagină nu există',
    text: 'Poate adresa s-a schimbat sau există o greșeală de scriere. De aici puteți continua rapid:',
    home: 'La pagina principală',
  },

  legal: {
    imprintTitle: 'Date legale (Impressum)',
    privacyTitle: 'Declarație de protecție a datelor',
    imprintDescription: 'Datele legale ale DELISON Pflegedienst GmbH, Berlin.',
    privacyDescription: 'Declarația de protecție a datelor a DELISON Pflegedienst GmbH, Berlin.',
    germanOnly:
      'Această pagină este disponibilă doar în limba germană. Versiunea germană este cea obligatorie din punct de vedere juridic. Dacă aveți întrebări, vă explicăm cu plăcere personal.',
  },

  pages: {
    home: {
      hero: {
        eyebrow: 'Îngrijire la domiciliu în Berlin',
        title: 'În siguranță. Însoțiți personal.',
        text: 'DELISON înseamnă îngrijire individuală la domiciliu și îngrijire intensivă ambulatorie în Berlin. Dorim să însoțim oamenii acolo unde se simt cel mai bine: în propria locuință. Îmbinăm competența profesională cu respectul, umanitatea și grija personală.',
        badge: {
          title: 'Persoane de contact dedicate',
          text: 'Discutăm individual cu dumneavoastră despre nevoile dumneavoastră.',
        },
      },
      services: {
        eyebrow: 'Serviciile noastre',
        title: 'Îngrijire adaptată nevoilor dumneavoastră',
        detailTitle: 'Serviciile noastre în detaliu',
        detailText: 'Îngrijire și sprijin individual – de încredere, personal și aproape.',
      },
      values: {
        eyebrow: 'Ce este important pentru noi',
        title: 'De încredere, adaptat nevoilor și uman',
        more: 'Mai multe despre DELISON',
        text: 'Persoane de contact dedicate, un comportament respectuos, o planificare a îngrijirii ușor de înțeles și o colaborare strânsă cu familia, medicii și ceilalți implicați. Scopul nostru este o îngrijire de încredere, adaptată nevoilor.',
        items: [
          {
            icon: 'user',
            title: 'Persoane de contact dedicate',
            text: 'Persoane de contact fixe, care vă cunosc situația.',
          },
          {
            icon: 'heart',
            title: 'Comportament respectuos',
            text: 'Demnitatea, autodeterminarea și obiceiurile dumneavoastră contează.',
          },
          {
            icon: 'clip',
            title: 'Planificare clară a îngrijirii',
            text: 'Planificată transparent și stabilită împreună cu dumneavoastră.',
          },
          {
            icon: 'users',
            title: 'Colaborare strânsă',
            text: 'Cu familia, medicii și ceilalți implicați.',
          },
        ],
      },
      steps: {
        eyebrow: 'Cum procedăm',
        title: 'În câțiva pași până la îngrijire',
        items: [
          { title: 'Contactați-ne', text: 'Telefonic sau prin formularul de solicitare.' },
          {
            title: 'Discuție despre nevoi',
            text: 'Stabilim împreună de ce sprijin aveți nevoie.',
          },
          {
            title: 'Verificarea condițiilor',
            text: 'Prescripția medicului, gradul de îngrijire (Pflegegrad) și acoperirea costurilor.',
          },
          { title: 'Începerea îngrijirii', text: 'Planificată individual – când există capacitate liberă.' },
        ],
        note: 'Solicitarea nu vă obligă la nimic. Îngrijirea se stabilește abia după o discuție personală și verificarea condițiilor.',
      },
      area: {
        eyebrow: 'Zona deservită',
        title: 'Îngrijire în apropierea dumneavoastră',
        text: 'Zona noastră de îngrijire la domiciliu cuprinde în principal Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg și părți învecinate selectate din Neukölln. Verificăm cu plăcere personal dacă îngrijirea este posibilă la adresa dumneavoastră.',
        cta: 'Verificați îngrijirea la adresa mea',
        caption: 'Reprezentare schematică · nu este o promisiune obligatorie pentru întreaga zonă',
      },
      career: {
        eyebrow: 'Carieră',
        title: 'Construim împreună îngrijirea',
        text: 'Doriți să vă aduceți experiența într-un serviciu de îngrijire nou? Descoperiți DELISON și oportunitățile dumneavoastră profesionale.',
        note: 'Candidatură scurtă în câteva minute – fără scrisoare de intenție și CV.',
      },
      contact: {
        eyebrow: 'Contact',
        title: 'Suntem aici pentru dumneavoastră',
        text: 'Aveți întrebări despre serviciile noastre sau doriți să solicitați îngrijire? Discutăm personal cu dumneavoastră pașii următori.',
      },
    },

    intensivpflege: {
      meta: {
        title: 'Îngrijire intensivă ambulatorie Berlin | DELISON',
        description:
          'Îngrijire intensivă individuală unu la unu la domiciliu. Discutați cu DELISON despre nevoia de îngrijire și o posibilă trecere din spital.',
      },
      hero: {
        eyebrow: 'Servicii · Îngrijire unu la unu',
        title: 'Îngrijire intensivă ambulatorie în Berlin',
        cta: 'Solicitați îngrijire intensivă',
        ctaSecondary: 'Discutați despre transfer',
        text: 'Nevoia de îngrijire intensivă schimbă viața persoanelor afectate și a familiilor lor. Conceptul nostru de îngrijire individuală unu la unu urmărește să facă posibilă o îngrijire adaptată nevoilor în mediul familiar de acasă.',
      },
      facts: {
        title: 'Pe scurt',
        items: [
          'Îngrijire individuală unu la unu în propria locuință',
          'Volum în funcție de nevoile stabilite și de îngrijirea aprobată',
          'Transfer însoțit din spital sau reabilitare',
          'Condiții conform § 37c SGB V, costurile se stabilesc cu casa de asigurări de sănătate (Krankenkasse)',
        ],
      },
      audience: {
        eyebrow: 'Pentru cine',
        title: 'Pentru cine este această îngrijire?',
        text: 'Pentru persoanele la care un medic a constatat nevoia de îngrijire intensivă ambulatorie, de exemplu în cazul ventilației invazive sau neinvazive ori al unui management complex al căilor respiratorii.',
        examples: [
          'Ventilație invazivă',
          'Ventilație neinvazivă',
          'Management complex al căilor respiratorii',
        ],
        note: 'Dacă îngrijirea este potrivită se verifică individual.',
      },
      services: {
        eyebrow: 'Servicii posibile',
        title: 'Ce poate cuprinde îngrijirea',
        items: [
          'Monitorizarea stării de sănătate',
          'Managementul ventilației',
          'Managementul canulei traheale',
          'Managementul secrețiilor',
          'Măsuri prescrise de medic',
          'Sprijin la îngrijire',
          'Gestionarea structurată a urgențelor',
        ],
        note: 'Întotdeauna conform prescripției medicului, calificării și planului individual de îngrijire.',
      },
      oneToOne: {
        eyebrow: 'Îngrijire individuală unu la unu',
        title: 'Îngrijire în propria locuință',
        cardCaption: 'Îngrijire individuală în propria locuință',
        paragraphs: [
          'Îngrijirea are loc în propria locuință. Numărul de ore necesar depinde de nevoile stabilite și de îngrijirea aprobată.',
          'O îngrijire 24 de ore din 24 este posibilă cu prescripție medicală, aprobare și capacitate de personal corespunzătoare.',
        ],
      },
      transition: {
        eyebrow: 'Transfer',
        title: 'Trecerea din spital sau reabilitare',
        cta: 'Solicitați transferul',
        text: 'Dorim să pregătim trecerea la îngrijirea la domiciliu împreună cu serviciul de externare, medicii curanți, familia și ceilalți furnizori de servicii.',
        steps: [
          {
            title: 'Verificarea condițiilor',
            text: 'Verificarea împreună a bazelor medicale și juridice.',
          },
          {
            title: 'Stabilirea dispozitivelor',
            text: 'Pregătirea dispozitivelor necesare pentru mediul de acasă.',
          },
          { title: 'Planificarea personalului', text: 'Planificarea personalului pentru îngrijirea unu la unu.' },
          { title: 'Stabilirea începutului', text: 'Stabilirea începutului îngrijirii cu toți cei implicați.' },
        ],
        partnerNote:
          'Sunteți spital, serviciu social sau serviciu de externare? Alegeți „Spital sau partener” în formularul de solicitare. Documentele medicale le schimbăm exclusiv pe o cale sigură convenită.',
      },
      costs: {
        eyebrow: 'Costuri',
        title: 'Costuri și condiții',
        paragraphs: [
          'Îngrijirea intensivă ambulatorie presupune în special îndeplinirea condițiilor medicale și juridice conform § 37c SGB V.',
          'Acoperirea costurilor și volumul exact trebuie stabilite cu casa de asigurări de sănătate (Krankenkasse) competentă. O confirmare obligatorie se dă abia după verificare.',
        ],
      },
      request: {
        eyebrow: 'Solicitare',
        title: 'Solicitați îngrijire intensivă',
        text: 'Descrieți-ne pe scurt situația – vă contactăm personal și discutăm pașii următori. Vă rugăm să nu trimiteți documente medicale prin formular.',
      },
    },

    haeuslichePflege: {
      meta: {
        title: 'Serviciu de îngrijire la domiciliu Berlin | DELISON',
        description:
          'Îngrijire la domiciliu conform SGB XI în Berlin – Treptow-Köpenick, Marzahn-Hellersdorf și Lichtenberg: îngrijire corporală, însoțire și ajutor în gospodărie în propria locuință. Solicitați consiliere personală.',
      },
      hero: {
        eyebrow: 'Servicii · Conform SGB XI',
        title: 'Îngrijire la domiciliu în Berlin',
        cta: 'Solicitați îngrijire la domiciliu',
        ctaSecondary: 'Consiliere personală',
        text: 'Dorim să sprijinim persoanele care au nevoie de îngrijire să își trăiască viața de zi cu zi acasă cât mai independent. Îngrijirea se adaptează nevoilor personale, abilităților existente și situației individuale de viață.',
      },
      facts: {
        title: 'Pe scurt',
        items: [
          'Sprijin în propria locuință',
          'Servicii conform SGB XI',
          'În funcție de gradul de îngrijire (Pflegegrad), prin asigurarea de îngrijire (Pflegeversicherung)',
          'O eventuală contribuție proprie o discutăm înainte de încheierea contractului',
        ],
      },
      services: {
        eyebrow: 'Servicii conform SGB XI',
        title: 'Sprijin potrivit vieții dumneavoastră de zi cu zi',
        items: [
          {
            icon: 'care',
            title: 'Îngrijire corporală',
            text: 'Ajutor la igiena personală, îmbrăcare și dezbrăcare, mobilitate și îngrijirea de zi cu zi.',
            points: ['Igienă personală', 'Îmbrăcare și dezbrăcare', 'Mobilitate', 'Alimentație'],
          },
          {
            icon: 'users',
            title: 'Însoțire și sprijin',
            text: 'Companie, activare și sprijin individual pentru o viață de zi cu zi mai ușoară.',
            points: ['Însoțire în cadrul îngrijirii', 'Companie și activare', 'Sprijin în viața de zi cu zi'],
          },
          {
            icon: 'home',
            title: 'Ajutor în gospodărie',
            text: 'Ajutor la cumpărături, gătit, curățenie, spălatul rufelor și alte treburi casnice.',
            points: ['Cumpărături', 'Gătit', 'Curățenie', 'Spălatul rufelor'],
          },
        ],
        note: 'Oferim serviciile în volumul convenit. Discutăm împreună ce sprijin este potrivit pentru dumneavoastră.',
      },
      financing: {
        eyebrow: 'Grad de îngrijire și finanțare',
        title: 'Ce acoperă asigurarea de îngrijire?',
        paragraphs: [
          'În funcție de gradul de îngrijire (Pflegegrad) și de condițiile personale, pot fi folosite servicii ale asigurării de îngrijire (Pflegeversicherung).',
          'Înainte de încheierea contractului discutăm nevoile, serviciile posibile și o eventuală contribuție proprie.',
        ],
      },
      consultation: {
        title: 'Consiliere personală',
        text: 'Consiliere inițială individuală și sprijin privind îngrijirea, asistența și drepturile posibile.',
        cta: 'Solicitați consiliere',
      },
      request: {
        title: 'Solicitați îngrijire la domiciliu',
        text: 'Spuneți-ne pe scurt la ce aveți nevoie de sprijin – vă contactăm personal și discutăm pașii următori. Vă rugăm să nu trimiteți documente medicale prin formular.',
      },
    },

    behandlungspflege: {
      meta: {
        title: 'Îngrijire medicală la domiciliu Berlin | DELISON',
        description:
          'Îngrijire medicală la domiciliu conform prescripției medicului: administrarea medicamentelor, injecții, îngrijirea rănilor și altele. DELISON serviciu de îngrijire în Berlin.',
      },
      hero: {
        eyebrow: 'Servicii · Conform SGB V',
        title: 'Îngrijire medicală la domiciliu',
        cta: 'Solicitați îngrijire medicală',
        ctaSecondary: 'Cum funcționează',
        text: 'Măsurile de îngrijire necesare din punct de vedere medical pot fi efectuate, în anumite condiții, la domiciliu. Adaptăm îngrijirea medicală la prescripția medicului și la cerințele individuale.',
      },
      facts: {
        title: 'Pe scurt',
        items: [
          'Pe baza prescripției medicului',
          'Servicii conform SGB V',
          'În propria locuință',
          'Aprobarea casei de asigurări de sănătate (Krankenkasse), dacă este necesar',
        ],
      },
      services: {
        eyebrow: 'Servicii posibile conform SGB V',
        title: 'Ce poate cuprinde îngrijirea medicală',
        intro:
          'Administrarea medicamentelor, injecții, îngrijirea rănilor și alte servicii medicale conform prescripției medicului.',
        items: [
          'Administrarea medicamentelor',
          'Injecții',
          'Măsurarea glicemiei',
          'Îngrijirea rănilor și pansamente',
          'Terapie compresivă',
          'Alte măsuri prescrise',
        ],
        note: 'În cadrul condițiilor profesionale și contractuale.',
      },
      process: {
        eyebrow: 'Cum procedăm',
        title: 'De la prescripție la îngrijire',
        steps: [
          {
            title: 'Prescripția medicului',
            text: 'Medicul dumneavoastră prescrie îngrijire medicală la domiciliu.',
          },
          {
            title: 'Verificarea aprobării',
            text: 'Dacă este necesar, se obține aprobarea casei de asigurări de sănătate (Krankenkasse).',
          },
          {
            title: 'Îngrijire acasă',
            text: 'Efectuăm măsurile prescrise la dumneavoastră acasă.',
          },
        ],
      },
      costs: {
        eyebrow: 'Costuri',
        title: 'Prescripție și acoperirea costurilor',
        paragraphs: [
          'Îngrijirea se stabilește pe baza prescripției medicului și a condițiilor legale în vigoare.',
          'Dacă este necesar, trebuie obținută aprobarea casei de asigurări de sănătate (Krankenkasse).',
        ],
      },
      request: {
        title: 'Solicitați îngrijire medicală',
        text: 'Ați primit o prescripție medicală sau doriți să aflați dacă îngrijirea medicală la domiciliu este o opțiune pentru dumneavoastră? Vă contactăm personal. Vă rugăm să nu trimiteți prescripția prin formular.',
      },
    },

    ueberUns: {
      meta: {
        title: 'Despre noi – serviciu de îngrijire la domiciliu în Berlin | DELISON',
        description:
          'DELISON Pflegedienst GmbH: îngrijire la domiciliu și îngrijire intensivă ambulatorie în Berlin – cu demnitate, competență și apropiere personală. Cunoașteți-ne.',
      },
      hero: {
        eyebrow: 'Despre noi',
        title: 'DELISON – îngrijire cu responsabilitate',
        cta: 'Contactați-ne',
        ctaSecondary: 'Carieră la DELISON',
        text: 'DELISON Pflegedienst GmbH este o companie de îngrijire nou înființată în Berlin. Scopul nostru este să îmbinăm îngrijirea profesională la domiciliu cu apropierea personală și o organizare responsabilă. În centru se află nevoile individuale ale oamenilor care ne încredințează îngrijirea lor.',
      },
      claim: {
        label: 'Motto-ul nostru',
        title: 'În siguranță. Însoțiți personal.',
        line: 'Individual. Uman. Aproape.',
      },
      values: {
        eyebrow: 'Valorile noastre',
        title: 'Ce susținem',
        items: [
          {
            icon: 'heart',
            title: 'Demnitate și autodeterminare',
            text: 'Respectăm deciziile personale și obiceiurile de viață.',
          },
          {
            icon: 'award',
            title: 'Profesionalism',
            text: 'Punem preț pe personal calificat, o integrare structurată și formare continuă.',
          },
          {
            icon: 'users',
            title: 'Colaborare',
            text: 'Promovăm un schimb deschis cu pacienții, familiile și partenerii profesionali.',
          },
          {
            icon: 'clip',
            title: 'Responsabilitate',
            text: 'Planificăm îngrijirea în mod clar și respectăm cerințele de calitate în vigoare.',
          },
        ],
      },
      band: {
        label: 'Standardul nostru',
        items: [
          { icon: 'heart', label: 'Cu suflet' },
          { icon: 'award', label: 'Competență' },
          { icon: 'home', label: 'Grijă' },
        ],
        slogan: ['Îngrijire competentă.', 'Mai multă calitate a vieții. Acasă.'],
      },
      team: {
        eyebrow: 'Echipa noastră',
        title: 'Persoanele dumneavoastră de contact',
        text: 'Persoanele de contact dedicate sunt importante pentru noi. Cunoașteți oamenii care poartă responsabilitatea la DELISON.',
      },
      area: {
        eyebrow: 'Zona deservită',
        title: 'Suntem aici pentru dumneavoastră în estul și sud-estul Berlinului',
        text: 'Zona noastră de îngrijire la domiciliu cuprinde în principal Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg și părți învecinate selectate din Neukölln. Verificăm cu plăcere personal dacă îngrijirea este posibilă la adresa dumneavoastră.',
        caption: 'Reprezentare schematică · nu este o promisiune obligatorie pentru întreaga zonă',
      },
      cta: {
        title: 'Cunoașteți-ne',
        button: 'Contactați-ne',
        text: 'Aveți întrebări despre serviciile noastre sau doriți să faceți parte din echipă? Așteptăm cu plăcere să discutăm.',
      },
    },

    kooperationspartner: {
      meta: {
        title: 'Pentru spitale și parteneri | DELISON Berlin',
        description:
          'Trecerea la îngrijirea la domiciliu: DELISON este persoana de contact pentru spitale, servicii sociale, servicii de externare, medici și unități de reabilitare din Berlin.',
      },
      hero: {
        eyebrow: 'Cooperare și transfer',
        title: 'Pentru spitale și parteneri',
        cta: 'Solicitați transferul',
        ctaSecondary: 'Discutați despre cooperare',
        text: 'Un transfer bine pregătit este decisiv pentru trecerea la îngrijirea la domiciliu. DELISON dorește să fie persoana de contact pentru spitale, servicii sociale, servicii de externare, medici, unități de reabilitare și alți parteneri de îngrijire.',
      },
      facts: {
        title: 'Pe scurt',
        items: [
          'Persoană de contact pentru transfer și cooperare',
          'Coordonare cu coordonatorul de îngrijire (PDL)',
          'Nevoile, capacitatea și începutul se planifică împreună',
          'Documente medicale doar pe o cale sigură',
        ],
      },
      partners: {
        eyebrow: 'Persoanele dumneavoastră de contact la DELISON',
        title: 'Pentru cine suntem aici',
        items: [
          { icon: 'steth', label: 'Spitale' },
          { icon: 'users', label: 'Servicii sociale' },
          { icon: 'clip', label: 'Servicii de externare' },
          { icon: 'plus', label: 'Medici' },
          { icon: 'home', label: 'Unități de reabilitare' },
          { icon: 'chat', label: 'Alți parteneri de îngrijire' },
        ],
      },
      process: {
        eyebrow: 'Transfer',
        title: 'Cum coordonăm transferul',
        text: 'Coordonăm împreună nevoile de îngrijire, capacitatea posibilă, condițiile organizatorice și începutul planificat.',
        steps: [
          {
            title: 'Solicitați transferul',
            text: 'Prin formular sau telefonic – fără documente medicale.',
          },
          {
            title: 'Coordonare cu PDL',
            text: 'Coordonatorul nostru de îngrijire discută nevoile și capacitatea posibilă.',
          },
          {
            title: 'Verificarea condițiilor',
            text: 'Pregătirea împreună a condițiilor organizatorice și a dispozitivelor necesare.',
          },
          {
            title: 'Planificarea începutului',
            text: 'Stabilirea începutului planificat al îngrijirii cu toți cei implicați.',
          },
        ],
      },
      documents: {
        title: 'Schimb sigur de documente',
        paragraphs: [
          'Documentele medicale se schimbă exclusiv pe o cale sigură convenită.',
          'Vă rugăm să nu trimiteți prin formularul de solicitare scrisori medicale, rezultate sau evaluări de îngrijire. Calea potrivită o stabilim împreună la prima discuție.',
        ],
      },
      services: {
        eyebrow: 'Servicii',
        title: 'Ce putem prelua',
      },
      area: {
        eyebrow: 'Zona deservită',
        title: 'Unde oferim îngrijire',
        text: 'Zona noastră de îngrijire la domiciliu cuprinde în principal Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg și părți învecinate selectate din Neukölln. Dacă îngrijirea este posibilă la domiciliul pacientei sau pacientului dumneavoastră verificăm de la caz la caz.',
        caption: 'Reprezentare schematică · nu este o promisiune obligatorie pentru întreaga zonă',
      },
      request: {
        eyebrow: 'Solicitare de transfer',
        title: 'Solicitați transferul',
        text: 'Indicați-ne persoana de contact, modalitatea de contact și domeniul serviciului – coordonatorul nostru de îngrijire vă va contacta pentru coordonare. Vă rugăm să nu trimiteți prin formular date ale pacienților sau documente medicale.',
      },
    },

    kontakt: {
      meta: {
        title: 'Contact și solicitare de îngrijire | DELISON Berlin',
        description:
          'Contact cu serviciul de îngrijire DELISON din Berlin: solicitați îngrijire, puneți întrebări despre servicii sau începeți o carieră la noi. Discutăm personal cu dumneavoastră pașii următori.',
      },
      hero: {
        eyebrow: 'Contact',
        title: 'Suntem aici pentru dumneavoastră',
        text: 'Aveți întrebări despre serviciile noastre, doriți să solicitați îngrijire sau să vă implicați profesional la DELISON? Contactați-ne fără ezitare. Discutăm personal cu dumneavoastră pașii următori.',
      },
      quick: {
        title: 'Contact direct',
      },
      routes: {
        eyebrow: 'Solicitarea dumneavoastră',
        title: 'Cum vă putem ajuta?',
        items: [
          {
            icon: 'heart',
            title: 'Solicitați îngrijire',
            text: 'Pentru persoanele care au nevoie de îngrijire și familiile lor: stabilim împreună nevoile și pașii următori.',
            href: '#anfrage',
            cta: 'La formularul de solicitare',
          },
          {
            icon: 'steth',
            title: 'Spitale și parteneri',
            text: 'Pentru spitale, servicii sociale și servicii de externare: coordonați transferul către îngrijirea la domiciliu.',
            href: '/kooperationspartner/',
            cta: 'La pagina pentru parteneri',
          },
          {
            icon: 'users',
            title: 'Candidatură',
            text: 'Pentru asistenți medicali și asistenți de îngrijire: cunoașteți DELISON și aplicați rapid și simplu.',
            href: '/karriere/',
            cta: 'La pagina de carieră',
          },
        ],
      },
      form: {
        eyebrow: 'Solicitare de îngrijire',
        title: 'Scrieți-ne',
        text: 'Completați formularul scurt – vă contactăm personal. Pentru o primă solicitare sunt suficiente câteva date.',
        detailsTitle: 'Date de contact',
      },
    },

    karriere: {
      meta: {
        title: 'Locuri de muncă în îngrijire Berlin | Carieră la DELISON',
        description:
          'Oportunități profesionale în îngrijirea la domiciliu și îngrijirea intensivă ambulatorie în Berlin. Cunoașteți DELISON.',
      },
      hero: {
        eyebrow: 'Carieră',
        title: 'Construim împreună îngrijirea',
        ctaSecondary: 'Vedeți profilurile de post',
        text: 'Căutați o perspectivă profesională în care competența și relația umană sunt apreciate? La DELISON dorim să construim o echipă care își asumă responsabilitatea și dezvoltă împreună îngrijirea.',
      },
      facts: {
        title: 'Candidatura dumneavoastră',
        items: [
          'Candidatură scurtă în câteva minute',
          'Nu este nevoie de scrisoare de intenție sau CV',
          'Îngrijire la domiciliu și îngrijire intensivă ambulatorie',
          'Răspuns prin datele de contact indicate',
        ],
      },
      profiles: {
        eyebrow: 'Profilurile noastre de post',
        title: 'Unde vă puteți implica',
        openBadge: 'Post disponibil',
        requirementsLabel: 'Cerințe',
        cta: 'Aplicați pentru acest profil',
      },
      benefits: {
        eyebrow: 'Ce dorim să oferim',
        title: 'O echipă în care să vă simțiți bine',
        items: [
          {
            icon: 'clip',
            title: 'Integrare structurată',
            text: 'Un început planificat în noile sarcini.',
          },
          {
            icon: 'user',
            title: 'Persoane de contact dedicate',
            text: 'Persoane de contact fixe pentru întrebările dumneavoastră.',
          },
          {
            icon: 'check',
            title: 'Dezvoltare profesională',
            text: 'Spațiu pentru formare continuă.',
          },
          {
            icon: 'heart',
            title: 'Colaborare respectuoasă',
            text: 'O relație bazată pe apreciere în echipă.',
          },
        ],
      },
      process: {
        eyebrow: 'Cum aplicați',
        title: 'În trei pași la DELISON',
        steps: [
          { title: 'Alegeți profilul de post', text: 'Alegeți domeniul potrivit pentru dumneavoastră.' },
          {
            title: 'Trimiteți candidatura scurtă',
            text: 'Doar câteva date – fără scrisoare de intenție și CV.',
          },
          {
            title: 'Primiți răspuns',
            text: 'Vă contactăm prin datele de contact indicate.',
          },
        ],
      },
      form: {
        eyebrow: 'Candidatură scurtă',
        title: 'Aplicați acum',
        text: 'Nu aveți nevoie de scrisoare de intenție sau CV. Sunt suficiente câteva date – restul îl discutăm personal.',
        callUs: 'Preferați personal? Sunați-ne:',
      },
    },
  },
}
