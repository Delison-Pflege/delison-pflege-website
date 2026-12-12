import type { Dictionary } from './dictionaries'

/**
 * Hrvatski (Croatian). Translated from the German reference (src/i18n/de/).
 * German official terms are kept in brackets. Native-speaker review recommended before launch.
 */
export const hr: Dictionary = {
  meta: {
    siteTitle: 'DELISON služba njege Berlin | Njega u kući i intenzivna njega',
    siteDescription:
      'DELISON služba njege u Berlinu – individualna njega u kući, medicinska njega i izvanbolnička intenzivna njega. Javite nam se osobno.',
  },
  claim: 'Sigurno zbrinuti. Osobno praćeni.',
  footerTagline: 'Njega u kući i izvanbolnička intenzivna njega u Berlinu.',

  nav: {
    home: 'Početna',
    services: 'Usluge',
    about: 'O nama',
    career: 'Karijera',
    contact: 'Kontakt',
    partners: 'Za bolnice i partnere',
    imprint: 'Impresum',
    privacy: 'Zaštita podataka',
  },

  services: {
    intensivpflege: {
      label: 'Izvanbolnička intenzivna njega',
      tag: 'Njega jedan na jedan',
      teaser:
        'Individualna njega jedan na jedan kod kuće za osobe kojima je potrebna intenzivna njega. Zajedno sa svim uključenima prilagođavamo njegu osobnim potrebama.',
    },
    haeuslichePflege: {
      label: 'Njega u kući',
      tag: 'Prema SGB XI',
      teaser:
        'Podrška u svakodnevnom životu i tjelesnoj njezi, kako bi samostalnost i kvaliteta života ostale očuvane što je dulje moguće.',
    },
    behandlungspflege: {
      label: 'Medicinska njega',
      tag: 'Prema SGB V',
      teaser:
        'Mjere njege koje propisuje liječnik, u kući – usklađene s individualnim potrebama i medicinskim uputama.',
    },
  },

  serviceDetails: {
    behandlung: {
      title: 'Medicinska njega',
      text: 'Davanje lijekova, injekcije, njega rana i druge medicinske usluge prema liječničkom propisu.',
    },
    koerper: {
      title: 'Tjelesna njega',
      text: 'Pomoć pri osobnoj higijeni, odijevanju i svlačenju, kretanju i svakodnevnoj njezi.',
    },
    betreuung: {
      title: 'Društvo i rasterećenje',
      text: 'Društvo, aktivacija i individualna podrška za lakši svakodnevni život.',
    },
    haushalt: {
      title: 'Pomoć u kućanstvu',
      text: 'Pomoć pri kupnji, kuhanju, čišćenju, pranju rublja i drugim kućanskim poslovima.',
    },
    aki: {
      title: 'Izvanbolnička intenzivna njega',
      text: 'Individualna njega jedan na jedan u vlastitom domu – stručno, sigurno i osobno.',
    },
    beratung: {
      title: 'Osobno savjetovanje',
      text: 'Individualno prvo savjetovanje i podrška o njezi, zbrinjavanju i mogućim pravima.',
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
    'Dijelovi Neuköllna',
  ],
  areaMap: {
    label: 'Shematski prikaz područja usluga na istoku i jugoistoku Berlina',
    neukoelln: 'Neukölln (dijelovi)',
  },

  jobs: {
    pfkAmbulant: {
      title: 'Medicinska sestra / tehničar (m/ž/d)',
      area: 'Njega u kući',
      description:
        'Provođenje i dokumentiranje mjera njege, suradnja s pacijentima i njihovim obiteljima.',
      requirements: ['Priznato obrazovanje u području njege', 'Vozačka dozvola, ovisno o poslu'],
    },
    pfkIntensiv: {
      title: 'Medicinska sestra / tehničar (m/ž/d)',
      area: 'Izvanbolnička intenzivna njega',
      description: 'Individualna njega osoba kojima je potrebna intenzivna njega.',
      requirements: [
        'Priznato obrazovanje u području njege',
        'AKI kvalifikacija potrebna za posao ili potvrđena mogućnost da je steknete',
      ],
    },
    pflegehilfe: {
      title: 'Pomoćni njegovatelj (m/ž/d)',
      area: 'Njega u kući',
      description:
        'Podrška pri dogovorenim mjerama njege i svakodnevnim poslovima, u skladu s kvalifikacijom i uputama.',
      requirements: [],
    },
  },

  teamRoles: {
    gf: 'Direktor/ica',
    pdl: 'Voditelj/ica službe njege (PDL)',
    stvPdl: 'Zamjenik/ca voditelja službe njege',
  },

  options: {
    requestService: {
      intensivpflege: 'Izvanbolnička intenzivna njega',
      haeuslichePflege: 'Njega u kući',
      behandlungspflege: 'Medicinska njega',
      allgemein: 'Opći upit',
    },
    applicationArea: {
      pfkAmbulant: 'Medicinska sestra / tehničar – njega u kući',
      pfkIntensiv: 'Medicinska sestra / tehničar – izvanbolnička intenzivna njega',
      pflegehilfe: 'Pomoćni njegovatelj – njega u kući',
      initiativ: 'Otvorena prijava',
    },
  },

  ui: {
    skipLink: 'Preskoči na sadržaj',
    logoLabel: 'DELISON služba njege – na početnu stranicu',
    logoSubline: 'Služba njege',
    logoSublineFooter: 'Pflegedienst GmbH',
    mainNav: 'Glavna navigacija',
    mobileNav: 'Mobilna navigacija',
    menu: 'Izbornik',
    close: 'Zatvori',
    call: 'Nazovite',
    callNumber: 'Nazovite:',
    requestCare: 'Zatražite njegu',
    apply: 'Prijavite se',
    learnMore: 'Saznajte više',
    about: 'o',
    step: 'Korak',
    breadcrumb: 'Putanja',
    language: 'Odaberite jezik',
    footerServices: 'Usluge',
    footerCompany: 'DELISON',
    footerContact: 'Kontakt',
    footerLegal: 'Pravne informacije',
    contact: {
      phone: 'Telefon',
      fax: 'Faks',
      email: 'E-pošta',
      address: 'Adresa',
      officeHours: 'Radno vrijeme',
      showMap: 'Prikaži na karti',
      mapNewTab: '(otvara OpenStreetMap u novoj kartici)',
    },
    emergency:
      'Ovaj kontaktni obrazac nije namijenjen hitnim medicinskim slučajevima. U slučaju opasnosti po život nazovite 112.',
    otherServices: {
      eyebrow: 'Ostale usluge',
      title: 'I ovo je dio DELISON-a',
    },
    requestEyebrow: 'Upit',
    yourRequest: 'Vaš upit',
    examples: 'Primjeri',
    districtsLabel: 'Četvrti u području usluga',
    servicesListLabel: 'Naše usluge',
    jobProfilesLabel: 'Naši profili poslova',
  },

  forms: {
    common: {
      optional: '(neobvezno)',
      required: 'Obvezna polja označena su s *.',
      choose: 'Molimo odaberite',
      contact: 'Telefon ili e-pošta',
      privacyLinkPrefix: 'Informacije o zaštiti podataka pronaći ćete u našoj',
      privacyLink: 'izjavi o zaštiti podataka',
      sending: 'Šalje se …',
      errorSummary: 'Molimo provjerite svoje podatke.',
      errorContactMissing: 'Molimo unesite broj telefona ili adresu e-pošte.',
      errorContactInvalid: 'Molimo unesite ispravan broj telefona ili adresu e-pošte.',
    },
    request: {
      title: 'Zatražite njegu',
      intro: 'Bez obveze – javit ćemo Vam se osobno.',
      requesterLegend: 'Upit šaljem kao',
      requesterPrivate: 'Osoba kojoj je potrebna njega ili član obitelji',
      requesterPartner: 'Bolnica ili partner',
      name: 'Ime i prezime',
      service: 'Željena usluga',
      postalCode: 'Poštanski broj',
      callbackTime: 'Vrijeme za povratni poziv',
      callbackPlaceholder: 'npr. prijepodne',
      privacyNotice:
        'Molimo da putem ovog obrasca ne šaljete medicinsku dokumentaciju ni povjerljive zdravstvene podatke.',
      noCommitment: 'Slanjem obrasca njega još nije dogovorena.',
      submit: 'Pošaljite upit',
      successTitle: 'Upit je poslan',
      success: 'Hvala Vam na upitu. Javit ćemo Vam se osobno. Time njega još nije dogovorena.',
      errorRequester: 'Molimo odaberite u kojem svojstvu šaljete upit.',
      errorName: 'Molimo unesite svoje ime.',
      errorService: 'Molimo odaberite uslugu.',
      errorPostalCode: 'Molimo unesite peteroznamenkasti poštanski broj.',
      errorRateLimit:
        'U kratkom ste vremenu poslali više upita. Molimo pokušajte ponovno kasnije ili nas nazovite.',
      errorSend:
        'Vaš upit trenutačno nije mogao biti poslan. Molimo pokušajte ponovno kasnije ili nas kontaktirajte telefonom.',
    },
    application: {
      title: 'Vaša kratka prijava',
      firstName: 'Ime',
      lastName: 'Prezime',
      area: 'Željeno područje rada',
      qualification: 'Kvalifikacija',
      qualificationPlaceholder: 'npr. medicinska sestra',
      startDate: 'Datum početka',
      startDatePlaceholder: 'npr. od veljače',
      privacyNotice:
        'Molimo da ne navodite podatke o zdravlju, vjeri ili bračnom stanju – te podatke ne trebamo.',
      noDocuments: 'Nije potrebno motivacijsko pismo ni životopis.',
      submit: 'Pošaljite prijavu',
      successTitle: 'Prijava je poslana',
      success: 'Hvala Vam na prijavi. Javit ćemo Vam se putem kontaktnih podataka koje ste naveli.',
      errorFirstName: 'Molimo unesite svoje ime.',
      errorLastName: 'Molimo unesite svoje prezime.',
      errorArea: 'Molimo odaberite područje rada.',
      errorRateLimit: 'U kratkom ste vremenu poslali više prijava. Molimo pokušajte ponovno kasnije.',
      errorSend:
        'Vaša prijava trenutačno nije mogla biti poslana. Molimo pokušajte ponovno kasnije ili nas nazovite.',
    },
  },

  notFound: {
    metaTitle: 'Stranica nije pronađena',
    eyebrow: 'Pogreška 404',
    title: 'Nažalost, ova stranica ne postoji',
    text: 'Možda se adresa promijenila ili je došlo do pogreške u pisanju. Ovdje brzo nastavljate dalje:',
    home: 'Na početnu stranicu',
  },

  legal: {
    imprintTitle: 'Impresum (Impressum)',
    privacyTitle: 'Izjava o zaštiti podataka',
    imprintDescription: 'Impresum tvrtke DELISON Pflegedienst GmbH, Berlin.',
    privacyDescription: 'Izjava o zaštiti podataka tvrtke DELISON Pflegedienst GmbH, Berlin.',
    germanOnly:
      'Ova je stranica dostupna samo na njemačkom jeziku. Pravno obvezujuća je njemačka verzija. Ako imate pitanja, rado ćemo Vam je osobno objasniti.',
  },

  pages: {
    home: {
      hero: {
        eyebrow: 'Njega u kući u Berlinu',
        title: 'Sigurno zbrinuti. Osobno praćeni.',
        text: 'DELISON znači individualnu njegu u kući i izvanbolničku intenzivnu njegu u Berlinu. Želimo pratiti ljude ondje gdje se osjećaju najugodnije: u vlastitom domu. Pritom spajamo stručnost s poštovanjem, ljudskošću i osobnom skrbi.',
        badge: {
          title: 'Osobne kontaktne osobe',
          text: 'O Vašim potrebama razgovaramo s Vama individualno.',
        },
      },
      services: {
        eyebrow: 'Naše usluge',
        title: 'Njega prilagođena Vašim potrebama',
        detailTitle: 'Naše usluge u detalje',
        detailText: 'Individualna njega i podrška – pouzdano, osobno i blizu.',
      },
      values: {
        eyebrow: 'Što nam je važno',
        title: 'Pouzdano, prema potrebama i ljudski',
        more: 'Više o DELISON-u',
        text: 'Osobne kontaktne osobe, odnos pun poštovanja, razumljivo planiranje njege i bliska suradnja s obitelji, liječnicima i drugim uključenima. Naš je cilj pouzdana njega prilagođena potrebama.',
        items: [
          {
            icon: 'user',
            title: 'Osobne kontaktne osobe',
            text: 'Stalne kontaktne osobe koje poznaju Vašu situaciju.',
          },
          {
            icon: 'heart',
            title: 'Odnos pun poštovanja',
            text: 'Dostojanstvo, samoodređenje i Vaše životne navike su važni.',
          },
          {
            icon: 'clip',
            title: 'Razumljivo planiranje njege',
            text: 'Transparentno planirano i dogovoreno s Vama.',
          },
          {
            icon: 'users',
            title: 'Bliska suradnja',
            text: 'S obitelji, liječnicima i drugim uključenima.',
          },
        ],
      },
      steps: {
        eyebrow: 'Postupak',
        title: 'Do njege u nekoliko koraka',
        items: [
          { title: 'Javite nam se', text: 'Telefonom ili putem obrasca za upit.' },
          {
            title: 'Razgovor o potrebama',
            text: 'Zajedno utvrđujemo kakva Vam je podrška potrebna.',
          },
          {
            title: 'Provjera uvjeta',
            text: 'Liječnički propis, stupanj njege (Pflegegrad) i pokrivanje troškova.',
          },
          { title: 'Početak njege', text: 'Individualno planirano – kada postoje slobodni kapaciteti.' },
        ],
        note: 'Upit je bez obveze. Njega se dogovara tek nakon osobnog razgovora i provjere uvjeta.',
      },
      area: {
        eyebrow: 'Područje usluga',
        title: 'Njega u Vašoj blizini',
        text: 'Naše područje njege u kući obuhvaća prije svega Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg i odabrane susjedne dijelove Neuköllna. Je li njega moguća u Vašem mjestu stanovanja, rado ćemo osobno provjeriti.',
        cta: 'Provjerite njegu na mojoj adresi',
        caption: 'Shematski prikaz · nije obvezujuće obećanje za cijelo područje',
      },
      career: {
        eyebrow: 'Karijera',
        title: 'Zajedno oblikujemo njegu',
        text: 'Želite li svoju stručnost unijeti u novu službu njege? Upoznajte DELISON i otkrijte svoje profesionalne mogućnosti.',
        note: 'Kratka prijava za nekoliko minuta – bez motivacijskog pisma i životopisa.',
      },
      contact: {
        eyebrow: 'Kontakt',
        title: 'Tu smo za Vas',
        text: 'Imate pitanja o našim uslugama ili želite zatražiti njegu? O sljedećim koracima razgovaramo s Vama osobno.',
      },
    },

    intensivpflege: {
      meta: {
        title: 'Izvanbolnička intenzivna njega Berlin | DELISON',
        description:
          'Individualna intenzivna njega jedan na jedan kod kuće. Razgovarajte s DELISON-om o potrebi za njegom i mogućem prelasku iz bolnice.',
      },
      hero: {
        eyebrow: 'Usluge · Njega jedan na jedan',
        title: 'Izvanbolnička intenzivna njega u Berlinu',
        cta: 'Zatražite intenzivnu njegu',
        ctaSecondary: 'Razgovarajte o prelasku',
        text: 'Potreba za intenzivnom njegom mijenja život oboljelih i njihovih obitelji. Naš koncept individualne njege jedan na jedan ima za cilj omogućiti njegu prilagođenu potrebama u poznatom kućnom okruženju.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Individualna njega jedan na jedan u vlastitom domu',
          'Opseg prema utvrđenim potrebama i odobrenoj njezi',
          'Praćeni prelazak iz bolnice ili rehabilitacije',
          'Uvjeti prema § 37c SGB V, troškovi se dogovaraju sa zdravstvenim osiguranjem (Krankenkasse)',
        ],
      },
      audience: {
        eyebrow: 'Za koga',
        title: 'Za koga je ova njega?',
        text: 'Za osobe kojima je liječnik utvrdio potrebu za izvanbolničkom intenzivnom njegom, primjerice kod invazivne ili neinvazivne ventilacije ili složenog zbrinjavanja dišnih putova.',
        examples: [
          'Invazivna ventilacija',
          'Neinvazivna ventilacija',
          'Složeno zbrinjavanje dišnih putova',
        ],
        note: 'Je li njega prikladna, provjerava se individualno.',
      },
      services: {
        eyebrow: 'Moguće usluge',
        title: 'Što njega može obuhvatiti',
        items: [
          'Praćenje zdravstvenog stanja',
          'Upravljanje ventilacijom',
          'Zbrinjavanje trahealne kanile',
          'Zbrinjavanje sekreta',
          'Mjere koje propisuje liječnik',
          'Podrška u njezi',
          'Strukturirano postupanje u hitnim slučajevima',
        ],
        note: 'Uvijek prema liječničkom propisu, kvalifikaciji i individualnom planu njege.',
      },
      oneToOne: {
        eyebrow: 'Individualna njega jedan na jedan',
        title: 'Njega u vlastitom domu',
        cardCaption: 'Individualna njega u vlastitom domu',
        paragraphs: [
          'Njega se odvija u vlastitom domu. Potreban broj sati ovisi o utvrđenim potrebama i odobrenoj njezi.',
          'Njega 24 sata na dan moguća je uz odgovarajući liječnički propis, odobrenje i kadrovske kapacitete.',
        ],
      },
      transition: {
        eyebrow: 'Prelazak',
        title: 'Prelazak iz bolnice ili rehabilitacije',
        cta: 'Zatražite prelazak',
        text: 'Prelazak na njegu u kući želimo pripremiti zajedno sa službom za otpust, liječnicima koji liječe, obitelji i drugim pružateljima usluga.',
        steps: [
          {
            title: 'Provjera uvjeta',
            text: 'Zajedno provjeriti medicinske i pravne osnove.',
          },
          {
            title: 'Dogovor o pomagalima',
            text: 'Pripremiti potrebna pomagala za kućno okruženje.',
          },
          { title: 'Planiranje osoblja', text: 'Kadrovski isplanirati njegu jedan na jedan.' },
          { title: 'Dogovor o početku', text: 'Sa svim uključenima odrediti početak njege.' },
        ],
        partnerNote:
          'Vi ste bolnica, socijalna služba ili služba za otpust? U obrascu za upit odaberite „Bolnica ili partner”. Medicinsku dokumentaciju razmjenjujemo isključivo dogovorenim sigurnim putem.',
      },
      costs: {
        eyebrow: 'Troškovi',
        title: 'Troškovi i uvjeti',
        paragraphs: [
          'Izvanbolnička intenzivna njega posebno zahtijeva ispunjenje medicinskih i pravnih uvjeta prema § 37c SGB V.',
          'Pokrivanje troškova i točan opseg moraju se dogovoriti s nadležnim zdravstvenim osiguranjem (Krankenkasse). Obvezujuća potvrda daje se tek nakon provjere.',
        ],
      },
      request: {
        eyebrow: 'Upit',
        title: 'Zatražite intenzivnu njegu',
        text: 'Ukratko nam opišite svoj zahtjev – javit ćemo Vam se osobno i razgovarati o sljedećim koracima. Molimo da putem obrasca ne šaljete medicinsku dokumentaciju.',
      },
    },

    haeuslichePflege: {
      meta: {
        title: 'Služba njege u kući Berlin | DELISON',
        description:
          'Njega u kući prema SGB XI u Berlinu – Treptow-Köpenick, Marzahn-Hellersdorf i Lichtenberg: tjelesna njega, društvo i pomoć u kućanstvu u vlastitom domu. Zatražite osobno savjetovanje.',
      },
      hero: {
        eyebrow: 'Usluge · Prema SGB XI',
        title: 'Njega u kući u Berlinu',
        cta: 'Zatražite njegu u kući',
        ctaSecondary: 'Osobno savjetovanje',
        text: 'Želimo podržati osobe kojima je potrebna njega da svoj svakodnevni život kod kuće vode što samostalnije. Njega se prilagođava osobnim potrebama, postojećim sposobnostima i individualnoj životnoj situaciji.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Podrška u vlastitom domu',
          'Usluge prema SGB XI',
          'Ovisno o stupnju njege (Pflegegrad) putem osiguranja za njegu (Pflegeversicherung)',
          'O mogućoj vlastitoj participaciji razgovaramo prije sklapanja ugovora',
        ],
      },
      services: {
        eyebrow: 'Usluge prema SGB XI',
        title: 'Podrška koja odgovara Vašem svakodnevnom životu',
        items: [
          {
            icon: 'care',
            title: 'Tjelesna njega',
            text: 'Pomoć pri osobnoj higijeni, odijevanju i svlačenju, kretanju i svakodnevnoj njezi.',
            points: ['Osobna higijena', 'Odijevanje i svlačenje', 'Kretanje', 'Uzimanje hrane'],
          },
          {
            icon: 'users',
            title: 'Društvo i rasterećenje',
            text: 'Društvo, aktivacija i individualna podrška za lakši svakodnevni život.',
            points: ['Podrška u okviru njege', 'Društvo i aktivacija', 'Rasterećenje u svakodnevici'],
          },
          {
            icon: 'home',
            title: 'Pomoć u kućanstvu',
            text: 'Pomoć pri kupnji, kuhanju, čišćenju, pranju rublja i drugim kućanskim poslovima.',
            points: ['Kupnja', 'Kuhanje', 'Čišćenje', 'Pranje rublja'],
          },
        ],
        note: 'Usluge pružamo u dogovorenom opsegu. Zajedno razgovaramo koja je podrška prava za Vas.',
      },
      financing: {
        eyebrow: 'Stupanj njege i financiranje',
        title: 'Što pokriva osiguranje za njegu?',
        paragraphs: [
          'Ovisno o stupnju njege (Pflegegrad) i osobnim uvjetima, mogu se koristiti usluge osiguranja za njegu (Pflegeversicherung).',
          'Prije sklapanja ugovora razgovaramo o potrebama, mogućim uslugama i eventualnoj vlastitoj participaciji.',
        ],
      },
      consultation: {
        title: 'Osobno savjetovanje',
        text: 'Individualno prvo savjetovanje i podrška o njezi, zbrinjavanju i mogućim pravima.',
        cta: 'Zatražite savjetovanje',
      },
      request: {
        title: 'Zatražite njegu u kući',
        text: 'Ukratko nam recite u čemu Vam je potrebna podrška – javit ćemo Vam se osobno i razgovarati o sljedećim koracima. Molimo da putem obrasca ne šaljete medicinsku dokumentaciju.',
      },
    },

    behandlungspflege: {
      meta: {
        title: 'Kućna medicinska njega Berlin | DELISON',
        description:
          'Medicinska njega kod kuće prema liječničkom propisu: davanje lijekova, injekcije, njega rana i drugo. DELISON služba njege u Berlinu.',
      },
      hero: {
        eyebrow: 'Usluge · Prema SGB V',
        title: 'Zdravstvena njega u kući i medicinska njega',
        cta: 'Zatražite medicinsku njegu',
        ctaSecondary: 'Kako to funkcionira',
        text: 'Medicinski potrebne mjere njege mogu se pod određenim uvjetima provoditi kod kuće. Medicinsku njegu usklađujemo s liječničkim propisom i individualnim zahtjevima.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Na temelju liječničkog propisa',
          'Usluge prema SGB V',
          'U vlastitom domu',
          'Odobrenje zdravstvenog osiguranja (Krankenkasse), ako je potrebno',
        ],
      },
      services: {
        eyebrow: 'Moguće usluge prema SGB V',
        title: 'Što medicinska njega može obuhvatiti',
        intro:
          'Davanje lijekova, injekcije, njega rana i druge medicinske usluge prema liječničkom propisu.',
        items: [
          'Davanje lijekova',
          'Injekcije',
          'Mjerenje šećera u krvi',
          'Njega rana i previjanje',
          'Kompresijska terapija',
          'Druge propisane mjere',
        ],
        note: 'U okviru stručnih i ugovornih uvjeta.',
      },
      process: {
        eyebrow: 'Postupak',
        title: 'Od propisa do njege',
        steps: [
          {
            title: 'Liječnički propis',
            text: 'Vaš liječnik propisuje zdravstvenu njegu u kući.',
          },
          {
            title: 'Provjera odobrenja',
            text: 'Ako je potrebno, pribavlja se odobrenje zdravstvenog osiguranja (Krankenkasse).',
          },
          {
            title: 'Njega kod kuće',
            text: 'Propisane mjere provodimo kod Vas kod kuće.',
          },
        ],
      },
      costs: {
        eyebrow: 'Troškovi',
        title: 'Propis i pokrivanje troškova',
        paragraphs: [
          'Njega se usklađuje na temelju liječničkog propisa i važećih pravnih uvjeta.',
          'Ako je potrebno, mora se pribaviti odobrenje zdravstvenog osiguranja (Krankenkasse).',
        ],
      },
      request: {
        title: 'Zatražite medicinsku njegu',
        text: 'Dobili ste liječnički propis ili želite znati dolazi li zdravstvena njega u kući u obzir za Vas? Javit ćemo Vam se osobno. Molimo da propis ne šaljete putem obrasca.',
      },
    },

    ueberUns: {
      meta: {
        title: 'O nama – služba njege u kući u Berlinu | DELISON',
        description:
          'DELISON Pflegedienst GmbH: njega u kući i izvanbolnička intenzivna njega u Berlinu – s dostojanstvom, stručnošću i osobnom bliskošću. Upoznajte nas.',
      },
      hero: {
        eyebrow: 'O nama',
        title: 'DELISON – njega s odgovornošću',
        cta: 'Kontaktirajte nas',
        ctaSecondary: 'Karijera u DELISON-u',
        text: 'DELISON Pflegedienst GmbH novoosnovana je tvrtka za njegu u Berlinu. Naš je cilj spojiti stručnu njegu u kući s osobnom bliskošću i odgovornom organizacijom. U središtu su individualne potrebe ljudi koji nam povjeravaju svoju njegu.',
      },
      claim: {
        label: 'Naš moto',
        title: 'Sigurno zbrinuti. Osobno praćeni.',
        line: 'Individualno. Ljudski. Blizu.',
      },
      values: {
        eyebrow: 'Naše vrijednosti',
        title: 'Za što se zalažemo',
        items: [
          {
            icon: 'heart',
            title: 'Dostojanstvo i samoodređenje',
            text: 'Poštujemo osobne odluke i životne navike.',
          },
          {
            icon: 'award',
            title: 'Stručnost',
            text: 'Cijenimo kvalificirano osoblje, strukturirano uvođenje u posao i stalno usavršavanje.',
          },
          {
            icon: 'users',
            title: 'Suradnja',
            text: 'Potičemo otvorenu razmjenu s pacijentima, obitelji i profesionalnim partnerima.',
          },
          {
            icon: 'clip',
            title: 'Odgovornost',
            text: 'Njegu planiramo razumljivo i pridržavamo se važećih zahtjeva kvalitete.',
          },
        ],
      },
      band: {
        label: 'Naš standard',
        items: [
          { icon: 'heart', label: 'Sa srcem' },
          { icon: 'award', label: 'Stručnost' },
          { icon: 'home', label: 'Skrb' },
        ],
        slogan: ['Stručna njega.', 'Više kvalitete života. Kod kuće.'],
      },
      team: {
        eyebrow: 'Naš tim',
        title: 'Vaše kontaktne osobe',
        text: 'Osobne kontaktne osobe važne su nam. Upoznajte ljude koji u DELISON-u nose odgovornost.',
      },
      area: {
        eyebrow: 'Područje usluga',
        title: 'Tu smo za Vas na istoku i jugoistoku Berlina',
        text: 'Naše područje njege u kući obuhvaća prije svega Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg i odabrane susjedne dijelove Neuköllna. Je li njega moguća u Vašem mjestu stanovanja, rado ćemo osobno provjeriti.',
        caption: 'Shematski prikaz · nije obvezujuće obećanje za cijelo područje',
      },
      cta: {
        title: 'Upoznajte nas',
        button: 'Kontaktirajte nas',
        text: 'Imate pitanja o našim uslugama ili želite postati dio tima? Radujemo se razgovoru.',
      },
    },

    kooperationspartner: {
      meta: {
        title: 'Za bolnice i partnere | DELISON Berlin',
        description:
          'Prelazak na njegu u kući: DELISON je kontakt za bolnice, socijalne službe, službe za otpust, liječnike i rehabilitacijske ustanove u Berlinu.',
      },
      hero: {
        eyebrow: 'Suradnja i prelazak',
        title: 'Za bolnice i partnere',
        cta: 'Zatražite prelazak',
        ctaSecondary: 'Razgovarajte o suradnji',
        text: 'Dobro pripremljen prelazak ključan je za prijelaz na njegu u kući. DELISON želi biti kontakt za bolnice, socijalne službe, službe za otpust, liječnike, rehabilitacijske ustanove i druge partnere u zbrinjavanju.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Kontakt za prelazak i suradnju',
          'Usklađivanje s voditeljem službe njege (PDL)',
          'Potrebe, kapaciteti i početak planiraju se zajedno',
          'Medicinska dokumentacija samo sigurnim putem',
        ],
      },
      partners: {
        eyebrow: 'Vaše kontaktne osobe u DELISON-u',
        title: 'Za koga smo tu',
        items: [
          { icon: 'steth', label: 'Bolnice' },
          { icon: 'users', label: 'Socijalne službe' },
          { icon: 'clip', label: 'Službe za otpust' },
          { icon: 'plus', label: 'Liječnici' },
          { icon: 'home', label: 'Rehabilitacijske ustanove' },
          { icon: 'chat', label: 'Drugi partneri u zbrinjavanju' },
        ],
      },
      process: {
        eyebrow: 'Prelazak',
        title: 'Kako usklađujemo prelazak',
        text: 'Zajedno usklađujemo potrebe za njegom, moguće kapacitete, organizacijske uvjete i planirani početak.',
        steps: [
          {
            title: 'Zatražite prelazak',
            text: 'Putem obrasca ili telefonom – bez medicinske dokumentacije.',
          },
          {
            title: 'Usklađivanje s PDL-om',
            text: 'Naš voditelj službe njege razgovara o potrebama i mogućim kapacitetima.',
          },
          {
            title: 'Provjera uvjeta',
            text: 'Zajedno pripremiti organizacijske uvjete i potrebna pomagala.',
          },
          {
            title: 'Planiranje početka',
            text: 'Sa svim uključenima odrediti planirani početak njege.',
          },
        ],
      },
      documents: {
        title: 'Sigurna razmjena dokumentacije',
        paragraphs: [
          'Medicinska dokumentacija razmjenjuje se isključivo dogovorenim sigurnim putem.',
          'Molimo da putem obrasca za upit ne šaljete liječnička izvješća, nalaze ni procjene njege. Odgovarajući put dogovaramo s Vama u prvom razgovoru.',
        ],
      },
      services: {
        eyebrow: 'Usluge',
        title: 'Što možemo preuzeti',
      },
      area: {
        eyebrow: 'Područje usluga',
        title: 'Gdje pružamo njegu',
        text: 'Naše područje njege u kući obuhvaća prije svega Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg i odabrane susjedne dijelove Neuköllna. Je li njega moguća u mjestu stanovanja Vaše pacijentice ili pacijenta, provjeravamo za svaki slučaj posebno.',
        caption: 'Shematski prikaz · nije obvezujuće obećanje za cijelo područje',
      },
      request: {
        eyebrow: 'Upit za prelazak',
        title: 'Zatražite prelazak',
        text: 'Navedite nam kontaktnu osobu, način kontakta i područje usluge – naš voditelj službe njege javit će se radi usklađivanja. Molimo da putem obrasca ne šaljete podatke o pacijentima ni medicinsku dokumentaciju.',
      },
    },

    kontakt: {
      meta: {
        title: 'Kontakt i upit za njegu | DELISON Berlin',
        description:
          'Kontakt s DELISON službom njege u Berlinu: zatražite njegu, postavite pitanja o uslugama ili započnite karijeru kod nas. O sljedećim koracima razgovaramo s Vama osobno.',
      },
      hero: {
        eyebrow: 'Kontakt',
        title: 'Tu smo za Vas',
        text: 'Imate pitanja o našim uslugama, želite zatražiti njegu ili se profesionalno uključiti u DELISON? Slobodno nam se javite. O sljedećim koracima razgovaramo s Vama osobno.',
      },
      quick: {
        title: 'Izravan kontakt',
      },
      routes: {
        eyebrow: 'Vaš zahtjev',
        title: 'Kako Vam možemo pomoći?',
        items: [
          {
            icon: 'heart',
            title: 'Zatražite njegu',
            text: 'Za osobe kojima je potrebna njega i njihove obitelji: zajedno utvrđujemo Vaše potrebe i sljedeće korake.',
            href: '#anfrage',
            cta: 'Na obrazac za upit',
          },
          {
            icon: 'steth',
            title: 'Bolnice i partneri',
            text: 'Za bolnice, socijalne službe i službe za otpust: uskladite prelazak na njegu u kući.',
            href: '/kooperationspartner/',
            cta: 'Na stranicu za partnere',
          },
          {
            icon: 'users',
            title: 'Prijava za posao',
            text: 'Za medicinske sestre/tehničare i pomoćne njegovatelje: upoznajte DELISON i prijavite se kratko i jednostavno.',
            href: '/karriere/',
            cta: 'Na stranicu karijere',
          },
        ],
      },
      form: {
        eyebrow: 'Upit za njegu',
        title: 'Pišite nam',
        text: 'Ispunite kratki obrazac – javit ćemo Vam se osobno. Za prvi upit dovoljno je nekoliko podataka.',
        detailsTitle: 'Kontaktni podaci',
      },
    },

    karriere: {
      meta: {
        title: 'Poslovi u njezi Berlin | Karijera u DELISON-u',
        description:
          'Profesionalne mogućnosti u njezi u kući i izvanbolničkoj intenzivnoj njezi u Berlinu. Upoznajte DELISON.',
      },
      hero: {
        eyebrow: 'Karijera',
        title: 'Zajedno oblikujemo njegu',
        ctaSecondary: 'Pogledajte profile poslova',
        text: 'Tražite profesionalnu perspektivu u kojoj se cijene stručnost i ljudski odnos? U DELISON-u želimo izgraditi tim koji preuzima odgovornost i zajedno razvija njegu.',
      },
      facts: {
        title: 'Vaša prijava',
        items: [
          'Kratka prijava za nekoliko minuta',
          'Nije potrebno motivacijsko pismo ni životopis',
          'Njega u kući i izvanbolnička intenzivna njega',
          'Odgovor putem kontaktnih podataka koje navedete',
        ],
      },
      profiles: {
        eyebrow: 'Naši profili poslova',
        title: 'Gdje se možete uključiti',
        openBadge: 'Otvoreno radno mjesto',
        requirementsLabel: 'Uvjeti',
        cta: 'Prijavite se za ovaj profil',
      },
      benefits: {
        eyebrow: 'Što želimo ponuditi',
        title: 'Tim u kojem ćete se dobro osjećati',
        items: [
          {
            icon: 'clip',
            title: 'Strukturirano uvođenje u posao',
            text: 'Planiran početak na novim zadacima.',
          },
          {
            icon: 'user',
            title: 'Osobne kontaktne osobe',
            text: 'Stalne kontaktne osobe za Vaša pitanja.',
          },
          {
            icon: 'check',
            title: 'Stručni razvoj',
            text: 'Prostor za stručno usavršavanje.',
          },
          {
            icon: 'heart',
            title: 'Suradnja s poštovanjem',
            text: 'Odnos uvažavanja u timu.',
          },
        ],
      },
      process: {
        eyebrow: 'Kako se prijaviti',
        title: 'U tri koraka do DELISON-a',
        steps: [
          { title: 'Odaberite profil posla', text: 'Odaberite područje koje Vam odgovara.' },
          {
            title: 'Pošaljite kratku prijavu',
            text: 'Samo nekoliko podataka – bez motivacijskog pisma i životopisa.',
          },
          {
            title: 'Dobijte odgovor',
            text: 'Javit ćemo Vam se putem kontaktnih podataka koje ste naveli.',
          },
        ],
      },
      form: {
        eyebrow: 'Kratka prijava',
        title: 'Prijavite se sada',
        text: 'Ne trebate motivacijsko pismo ni životopis. Dovoljno je nekoliko podataka – o svemu ostalom razgovaramo osobno.',
        callUs: 'Radije osobno? Nazovite nas:',
      },
    },
  },
}
