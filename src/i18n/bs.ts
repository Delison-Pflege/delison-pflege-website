import type { Dictionary } from './dictionaries'

/**
 * Bosanski (Bosnian, Latin script). Translated from the German reference (src/i18n/de/).
 * German official terms are kept in brackets. Native-speaker review recommended before launch.
 */
export const bs: Dictionary = {
  meta: {
    siteTitle: 'DELISON služba njege Berlin | Kućna njega i intenzivna njega',
    siteDescription:
      'DELISON služba njege u Berlinu – individualna kućna njega, medicinska njega i vanbolnička intenzivna njega. Kontaktirajte nas lično.',
  },
  claim: 'Sigurno zbrinuti. Lično praćeni.',
  footerTagline: 'Kućna njega i vanbolnička intenzivna njega u Berlinu.',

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
      label: 'Vanbolnička intenzivna njega',
      tag: 'Njega jedan na jedan',
      teaser:
        'Individualna njega jedan na jedan kod kuće za osobe kojima je potrebna intenzivna njega. Zajedno sa svim uključenima prilagođavamo njegu ličnim potrebama.',
    },
    haeuslichePflege: {
      label: 'Kućna njega',
      tag: 'Prema SGB XI',
      teaser:
        'Podrška u svakodnevnom životu i tjelesnoj njezi, kako bi samostalnost i kvalitet života ostali očuvani što je duže moguće.',
    },
    behandlungspflege: {
      label: 'Medicinska njega',
      tag: 'Prema SGB V',
      teaser:
        'Mjere njege koje propisuje ljekar, kod kuće – usklađene s individualnim potrebama i medicinskim uputama.',
    },
  },

  serviceDetails: {
    behandlung: {
      title: 'Medicinska njega',
      text: 'Davanje lijekova, injekcije, njega rana i druge medicinske usluge prema ljekarskom propisu.',
    },
    koerper: {
      title: 'Tjelesna njega',
      text: 'Pomoć pri ličnoj higijeni, oblačenju i svlačenju, kretanju i svakodnevnoj njezi.',
    },
    betreuung: {
      title: 'Društvo i rasterećenje',
      text: 'Društvo, aktivacija i individualna podrška za lakši svakodnevni život.',
    },
    haushalt: {
      title: 'Pomoć u domaćinstvu',
      text: 'Pomoć pri kupovini, kuhanju, čišćenju, pranju veša i drugim kućnim poslovima.',
    },
    aki: {
      title: 'Vanbolnička intenzivna njega',
      text: 'Individualna njega jedan na jedan u vlastitom domu – stručno, sigurno i lično.',
    },
    beratung: {
      title: 'Lično savjetovanje',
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
    label: 'Šematski prikaz područja usluga na istoku i jugoistoku Berlina',
    neukoelln: 'Neukölln (dijelovi)',
  },

  jobs: {
    pfkAmbulant: {
      title: 'Medicinska sestra / tehničar (m/ž/d)',
      area: 'Kućna njega',
      description:
        'Provođenje i dokumentovanje mjera njege, saradnja s pacijentima i njihovim porodicama.',
      requirements: ['Priznato obrazovanje u oblasti njege', 'Vozačka dozvola, zavisno od posla'],
    },
    pfkIntensiv: {
      title: 'Medicinska sestra / tehničar (m/ž/d)',
      area: 'Vanbolnička intenzivna njega',
      description: 'Individualna njega osoba kojima je potrebna intenzivna njega.',
      requirements: [
        'Priznato obrazovanje u oblasti njege',
        'AKI kvalifikacija potrebna za posao ili potvrđena mogućnost da je steknete',
      ],
    },
    pflegehilfe: {
      title: 'Pomoćni njegovatelj (m/ž/d)',
      area: 'Kućna njega',
      description:
        'Podrška pri dogovorenim mjerama njege i svakodnevnim poslovima, u skladu s kvalifikacijom i uputama.',
      requirements: [],
    },
  },

  teamRoles: {
    gf: 'Direktor/ica',
    pdl: 'Rukovodilac/teljica službe njege (PDL)',
    stvPdl: 'Zamjenik/ca rukovodioca službe njege',
  },

  options: {
    requestService: {
      intensivpflege: 'Vanbolnička intenzivna njega',
      haeuslichePflege: 'Kućna njega',
      behandlungspflege: 'Medicinska njega',
      allgemein: 'Opći upit',
    },
    applicationArea: {
      pfkAmbulant: 'Medicinska sestra / tehničar – kućna njega',
      pfkIntensiv: 'Medicinska sestra / tehničar – vanbolnička intenzivna njega',
      pflegehilfe: 'Pomoćni njegovatelj – kućna njega',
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
    menu: 'Meni',
    close: 'Zatvori',
    call: 'Pozovite',
    callNumber: 'Pozovite:',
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
      email: 'E-mail',
      address: 'Adresa',
      officeHours: 'Radno vrijeme',
      showMap: 'Prikaži na karti',
      mapNewTab: '(otvara OpenStreetMap u novoj kartici)',
    },
    emergency:
      'Ovaj kontakt formular nije namijenjen hitnim medicinskim slučajevima. U slučaju opasnosti po život pozovite 112.',
    otherServices: {
      eyebrow: 'Ostale usluge',
      title: 'I ovo je dio DELISON-a',
    },
    requestEyebrow: 'Upit',
    yourRequest: 'Vaš upit',
    examples: 'Primjeri',
    districtsLabel: 'Dijelovi grada u području usluga',
    servicesListLabel: 'Naše usluge',
    jobProfilesLabel: 'Naši profili poslova',
  },

  forms: {
    common: {
      optional: '(neobavezno)',
      required: 'Obavezna polja su označena sa *.',
      choose: 'Molimo odaberite',
      contact: 'Telefon ili e-mail',
      privacyLinkPrefix: 'Informacije o zaštiti podataka pronaći ćete u našoj',
      privacyLink: 'izjavi o zaštiti podataka',
      sending: 'Šalje se …',
      errorSummary: 'Molimo provjerite Vaše podatke.',
      errorContactMissing: 'Molimo unesite broj telefona ili e-mail adresu.',
      errorContactInvalid: 'Molimo unesite ispravan broj telefona ili e-mail adresu.',
    },
    request: {
      title: 'Zatražite njegu',
      intro: 'Bez obaveze – javit ćemo Vam se lično.',
      requesterLegend: 'Upit šaljem kao',
      requesterPrivate: 'Osoba kojoj je potrebna njega ili član porodice',
      requesterPartner: 'Bolnica ili partner',
      name: 'Ime i prezime',
      service: 'Željena usluga',
      postalCode: 'Poštanski broj',
      callbackTime: 'Vrijeme za povratni poziv',
      callbackPlaceholder: 'npr. prijepodne',
      privacyNotice:
        'Molimo da putem ovog formulara ne šaljete medicinsku dokumentaciju niti povjerljive zdravstvene podatke.',
      noCommitment: 'Slanjem formulara njega još nije dogovorena.',
      submit: 'Pošaljite upit',
      successTitle: 'Upit je poslan',
      success:
        'Hvala Vam na upitu. Javit ćemo Vam se lično. Time njega još nije dogovorena.',
      errorRequester: 'Molimo odaberite u kojem svojstvu šaljete upit.',
      errorName: 'Molimo unesite Vaše ime.',
      errorService: 'Molimo odaberite uslugu.',
      errorPostalCode: 'Molimo unesite petocifreni poštanski broj.',
      errorRateLimit:
        'Poslali ste više upita u kratkom vremenu. Molimo pokušajte ponovo kasnije ili nas nazovite.',
      errorSend:
        'Vaš upit trenutno nije mogao biti poslan. Molimo pokušajte ponovo kasnije ili nas kontaktirajte telefonom.',
    },
    application: {
      title: 'Vaša kratka prijava',
      firstName: 'Ime',
      lastName: 'Prezime',
      area: 'Željena oblast rada',
      qualification: 'Kvalifikacija',
      qualificationPlaceholder: 'npr. medicinska sestra',
      startDate: 'Datum početka',
      startDatePlaceholder: 'npr. od februara',
      privacyNotice:
        'Molimo da ne navodite podatke o zdravlju, vjeri ili bračnom stanju – te podatke ne trebamo.',
      noDocuments: 'Nije potrebno propratno pismo ni biografija.',
      submit: 'Pošaljite prijavu',
      successTitle: 'Prijava je poslana',
      success: 'Hvala Vam na prijavi. Javit ćemo Vam se putem kontakt podataka koje ste naveli.',
      errorFirstName: 'Molimo unesite Vaše ime.',
      errorLastName: 'Molimo unesite Vaše prezime.',
      errorArea: 'Molimo odaberite oblast rada.',
      errorRateLimit: 'Poslali ste više prijava u kratkom vremenu. Molimo pokušajte ponovo kasnije.',
      errorSend:
        'Vaša prijava trenutno nije mogla biti poslana. Molimo pokušajte ponovo kasnije ili nas nazovite.',
    },
  },

  notFound: {
    metaTitle: 'Stranica nije pronađena',
    eyebrow: 'Greška 404',
    title: 'Nažalost, ova stranica ne postoji',
    text: 'Možda se adresa promijenila ili je nastala greška u kucanju. Ovdje brzo nastavljate dalje:',
    home: 'Na početnu stranicu',
  },

  legal: {
    imprintTitle: 'Impresum (Impressum)',
    privacyTitle: 'Izjava o zaštiti podataka',
    imprintDescription: 'Impresum DELISON Pflegedienst GmbH, Berlin.',
    privacyDescription: 'Izjava o zaštiti podataka DELISON Pflegedienst GmbH, Berlin.',
    germanOnly:
      'Ova stranica je dostupna samo na njemačkom jeziku. Pravno obavezujuća je njemačka verzija. Ako imate pitanja, rado ćemo Vam je lično objasniti.',
  },

  pages: {
    home: {
      hero: {
        eyebrow: 'Kućna njega u Berlinu',
        title: 'Sigurno zbrinuti. Lično praćeni.',
        text: 'DELISON znači individualnu kućnu njegu i vanbolničku intenzivnu njegu u Berlinu. Želimo pratiti ljude tamo gdje se osjećaju najugodnije: u vlastitom domu. Pri tome spajamo stručnost s poštovanjem, ljudskošću i ličnom brigom.',
        badge: {
          title: 'Lične kontakt osobe',
          text: 'Vaše potrebe razgovaramo s Vama individualno.',
        },
      },
      services: {
        eyebrow: 'Naše usluge',
        title: 'Njega prilagođena Vašim potrebama',
        detailTitle: 'Naše usluge detaljno',
        detailText: 'Individualna njega i podrška – pouzdano, lično i blizu.',
      },
      values: {
        eyebrow: 'Šta nam je važno',
        title: 'Pouzdano, prema potrebama i ljudski',
        more: 'Više o DELISON-u',
        text: 'Lične kontakt osobe, odnos pun poštovanja, razumljivo planiranje njege i bliska saradnja s porodicom, ljekarima i drugim uključenima. Naš cilj je pouzdana njega prilagođena potrebama.',
        items: [
          {
            icon: 'user',
            title: 'Lične kontakt osobe',
            text: 'Stalne kontakt osobe koje poznaju Vašu situaciju.',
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
            title: 'Bliska saradnja',
            text: 'S porodicom, ljekarima i drugim uključenima.',
          },
        ],
      },
      steps: {
        eyebrow: 'Postupak',
        title: 'Do njege u nekoliko koraka',
        items: [
          { title: 'Javite nam se', text: 'Telefonom ili putem formulara za upit.' },
          {
            title: 'Razgovor o potrebama',
            text: 'Zajedno utvrđujemo kakva Vam je podrška potrebna.',
          },
          {
            title: 'Provjera uslova',
            text: 'Ljekarski propis, stepen njege (Pflegegrad) i pokrivanje troškova.',
          },
          { title: 'Početak njege', text: 'Individualno planirano – kada ima slobodnih kapaciteta.' },
        ],
        note: 'Upit je bez obaveze. Njega se dogovara tek nakon ličnog razgovora i provjere uslova.',
      },
      area: {
        eyebrow: 'Područje usluga',
        title: 'Njega u Vašoj blizini',
        text: 'Naše područje kućne njege obuhvata prije svega Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg i odabrane susjedne dijelove Neuköllna. Da li je njega moguća u Vašem mjestu stanovanja, rado ćemo lično provjeriti.',
        cta: 'Provjerite njegu na mojoj adresi',
        caption: 'Šematski prikaz · nije obavezujuće obećanje za cijelo područje',
      },
      career: {
        eyebrow: 'Karijera',
        title: 'Zajedno oblikujemo njegu',
        text: 'Želite li svoju stručnost unijeti u novu službu njege? Upoznajte DELISON i otkrijte svoje profesionalne mogućnosti.',
        note: 'Kratka prijava za nekoliko minuta – bez propratnog pisma i biografije.',
      },
      contact: {
        eyebrow: 'Kontakt',
        title: 'Tu smo za Vas',
        text: 'Imate pitanja o našim uslugama ili želite zatražiti njegu? Sljedeće korake razgovaramo s Vama lično.',
      },
    },

    intensivpflege: {
      meta: {
        title: 'Vanbolnička intenzivna njega Berlin | DELISON',
        description:
          'Individualna intenzivna njega jedan na jedan kod kuće. Razgovarajte s DELISON-om o potrebi za njegom i mogućem prelasku iz bolnice.',
      },
      hero: {
        eyebrow: 'Usluge · Njega jedan na jedan',
        title: 'Vanbolnička intenzivna njega u Berlinu',
        cta: 'Zatražite intenzivnu njegu',
        ctaSecondary: 'Razgovarajte o prelasku',
        text: 'Potreba za intenzivnom njegom mijenja život oboljelih i njihovih porodica. Naš koncept individualne njege jedan na jedan ima za cilj omogućiti njegu prilagođenu potrebama u poznatom kućnom okruženju.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Individualna njega jedan na jedan u vlastitom domu',
          'Obim prema utvrđenim potrebama i odobrenoj njezi',
          'Praćeni prelazak iz bolnice ili rehabilitacije',
          'Uslovi prema § 37c SGB V, troškovi se dogovaraju sa zdravstvenim osiguranjem (Krankenkasse)',
        ],
      },
      audience: {
        eyebrow: 'Za koga',
        title: 'Za koga je ova njega?',
        text: 'Za osobe kojima je ljekar utvrdio potrebu za vanbolničkom intenzivnom njegom, na primjer kod invazivne ili neinvazivne ventilacije ili složenog upravljanja disajnim putevima.',
        examples: [
          'Invazivna ventilacija',
          'Neinvazivna ventilacija',
          'Složeno upravljanje disajnim putevima',
        ],
        note: 'Da li je njega prikladna, provjerava se individualno.',
      },
      services: {
        eyebrow: 'Moguće usluge',
        title: 'Šta njega može obuhvatiti',
        items: [
          'Praćenje zdravstvenog stanja',
          'Upravljanje ventilacijom',
          'Upravljanje trahealnom kanilom',
          'Upravljanje sekretom',
          'Mjere koje propisuje ljekar',
          'Podrška u njezi',
          'Strukturisano postupanje u hitnim slučajevima',
        ],
        note: 'Uvijek prema ljekarskom propisu, kvalifikaciji i individualnom planu njege.',
      },
      oneToOne: {
        eyebrow: 'Individualna njega jedan na jedan',
        title: 'Njega u vlastitom domu',
        cardCaption: 'Individualna njega u vlastitom domu',
        paragraphs: [
          'Njega se odvija u vlastitom domu. Potreban broj sati zavisi od utvrđenih potreba i odobrene njege.',
          'Njega 24 sata dnevno moguća je uz odgovarajući ljekarski propis, odobrenje i kadrovske kapacitete.',
        ],
      },
      transition: {
        eyebrow: 'Prelazak',
        title: 'Prelazak iz bolnice ili rehabilitacije',
        cta: 'Zatražite prelazak',
        text: 'Prelazak na kućnu njegu želimo pripremiti zajedno sa službom za otpust, ljekarima koji liječe, porodicom i drugim pružaocima usluga.',
        steps: [
          {
            title: 'Provjera uslova',
            text: 'Zajedno provjeriti medicinske i pravne osnove.',
          },
          {
            title: 'Dogovor o pomagalima',
            text: 'Pripremiti potrebna pomagala za kućno okruženje.',
          },
          { title: 'Planiranje osoblja', text: 'Kadrovski isplanirati njegu jedan na jedan.' },
          { title: 'Dogovor o početku', text: 'S svim uključenima odrediti početak njege.' },
        ],
        partnerNote:
          'Vi ste bolnica, socijalna služba ili služba za otpust? U formularu za upit odaberite „Bolnica ili partner“. Medicinsku dokumentaciju razmjenjujemo isključivo dogovorenim sigurnim putem.',
      },
      costs: {
        eyebrow: 'Troškovi',
        title: 'Troškovi i uslovi',
        paragraphs: [
          'Vanbolnička intenzivna njega posebno zahtijeva ispunjenje medicinskih i pravnih uslova prema § 37c SGB V.',
          'Pokrivanje troškova i tačan obim moraju se dogovoriti s nadležnim zdravstvenim osiguranjem (Krankenkasse). Obavezujuća potvrda daje se tek nakon provjere.',
        ],
      },
      request: {
        eyebrow: 'Upit',
        title: 'Zatražite intenzivnu njegu',
        text: 'Ukratko nam opišite Vaš zahtjev – javit ćemo Vam se lično i razgovarati o sljedećim koracima. Molimo da putem formulara ne šaljete medicinsku dokumentaciju.',
      },
    },

    haeuslichePflege: {
      meta: {
        title: 'Služba kućne njege Berlin | DELISON',
        description:
          'Kućna njega prema SGB XI u Berlinu – Treptow-Köpenick, Marzahn-Hellersdorf i Lichtenberg: tjelesna njega, društvo i pomoć u domaćinstvu u vlastitom domu. Zatražite lično savjetovanje.',
      },
      hero: {
        eyebrow: 'Usluge · Prema SGB XI',
        title: 'Kućna njega u Berlinu',
        cta: 'Zatražite kućnu njegu',
        ctaSecondary: 'Lično savjetovanje',
        text: 'Želimo podržati osobe kojima je potrebna njega da svoj svakodnevni život kod kuće vode što samostalnije. Njega se prilagođava ličnim potrebama, postojećim sposobnostima i individualnoj životnoj situaciji.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Podrška u vlastitom domu',
          'Usluge prema SGB XI',
          'Zavisno od stepena njege (Pflegegrad) putem osiguranja za njegu (Pflegeversicherung)',
          'O mogućem vlastitom učešću razgovaramo prije zaključenja ugovora',
        ],
      },
      services: {
        eyebrow: 'Usluge prema SGB XI',
        title: 'Podrška koja odgovara Vašem svakodnevnom životu',
        items: [
          {
            icon: 'care',
            title: 'Tjelesna njega',
            text: 'Pomoć pri ličnoj higijeni, oblačenju i svlačenju, kretanju i svakodnevnoj njezi.',
            points: ['Lična higijena', 'Oblačenje i svlačenje', 'Kretanje', 'Uzimanje hrane'],
          },
          {
            icon: 'users',
            title: 'Društvo i rasterećenje',
            text: 'Društvo, aktivacija i individualna podrška za lakši svakodnevni život.',
            points: ['Podrška u okviru njege', 'Društvo i aktivacija', 'Rasterećenje u svakodnevici'],
          },
          {
            icon: 'home',
            title: 'Pomoć u domaćinstvu',
            text: 'Pomoć pri kupovini, kuhanju, čišćenju, pranju veša i drugim kućnim poslovima.',
            points: ['Kupovina', 'Kuhanje', 'Čišćenje', 'Pranje veša'],
          },
        ],
        note: 'Usluge pružamo u dogovorenom obimu. Zajedno razgovaramo koja je podrška prava za Vas.',
      },
      financing: {
        eyebrow: 'Stepen njege i finansiranje',
        title: 'Šta pokriva osiguranje za njegu?',
        paragraphs: [
          'Zavisno od stepena njege (Pflegegrad) i ličnih uslova, mogu se koristiti usluge osiguranja za njegu (Pflegeversicherung).',
          'Prije zaključenja ugovora razgovaramo o potrebama, mogućim uslugama i eventualnom vlastitom učešću.',
        ],
      },
      consultation: {
        title: 'Lično savjetovanje',
        text: 'Individualno prvo savjetovanje i podrška o njezi, zbrinjavanju i mogućim pravima.',
        cta: 'Zatražite savjetovanje',
      },
      request: {
        title: 'Zatražite kućnu njegu',
        text: 'Ukratko nam recite u čemu Vam je potrebna podrška – javit ćemo Vam se lično i razgovarati o sljedećim koracima. Molimo da putem formulara ne šaljete medicinsku dokumentaciju.',
      },
    },

    behandlungspflege: {
      meta: {
        title: 'Kućna medicinska njega Berlin | DELISON',
        description:
          'Medicinska njega kod kuće prema ljekarskom propisu: davanje lijekova, injekcije, njega rana i drugo. DELISON služba njege u Berlinu.',
      },
      hero: {
        eyebrow: 'Usluge · Prema SGB V',
        title: 'Kućna bolnička njega i medicinska njega',
        cta: 'Zatražite medicinsku njegu',
        ctaSecondary: 'Kako to funkcioniše',
        text: 'Medicinski potrebne mjere njege mogu se pod određenim uslovima provoditi kod kuće. Medicinsku njegu usklađujemo s ljekarskim propisom i individualnim zahtjevima.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Na osnovu ljekarskog propisa',
          'Usluge prema SGB V',
          'U vlastitom domu',
          'Odobrenje zdravstvenog osiguranja (Krankenkasse), ako je potrebno',
        ],
      },
      services: {
        eyebrow: 'Moguće usluge prema SGB V',
        title: 'Šta medicinska njega može obuhvatiti',
        intro:
          'Davanje lijekova, injekcije, njega rana i druge medicinske usluge prema ljekarskom propisu.',
        items: [
          'Davanje lijekova',
          'Injekcije',
          'Mjerenje šećera u krvi',
          'Njega rana i previjanje',
          'Kompresivna terapija',
          'Druge propisane mjere',
        ],
        note: 'U okviru stručnih i ugovornih uslova.',
      },
      process: {
        eyebrow: 'Postupak',
        title: 'Od propisa do njege',
        steps: [
          {
            title: 'Ljekarski propis',
            text: 'Vaš ljekar propisuje kućnu bolničku njegu.',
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
          'Njega se usklađuje na osnovu ljekarskog propisa i važećih pravnih uslova.',
          'Ako je potrebno, mora se pribaviti odobrenje zdravstvenog osiguranja (Krankenkasse).',
        ],
      },
      request: {
        title: 'Zatražite medicinsku njegu',
        text: 'Dobili ste ljekarski propis ili želite znati da li kućna bolnička njega dolazi u obzir za Vas? Javit ćemo Vam se lično. Molimo da propis ne šaljete putem formulara.',
      },
    },

    ueberUns: {
      meta: {
        title: 'O nama – služba kućne njege u Berlinu | DELISON',
        description:
          'DELISON Pflegedienst GmbH: kućna njega i vanbolnička intenzivna njega u Berlinu – s dostojanstvom, stručnošću i ličnom bliskošću. Upoznajte nas.',
      },
      hero: {
        eyebrow: 'O nama',
        title: 'DELISON – njega s odgovornošću',
        cta: 'Kontaktirajte nas',
        ctaSecondary: 'Karijera u DELISON-u',
        text: 'DELISON Pflegedienst GmbH je novoosnovana kompanija za njegu u Berlinu. Naš cilj je spojiti stručnu kućnu njegu s ličnom bliskošću i odgovornom organizacijom. U središtu su individualne potrebe ljudi koji nam povjeravaju svoju njegu.',
      },
      claim: {
        label: 'Naš moto',
        title: 'Sigurno zbrinuti. Lično praćeni.',
        line: 'Individualno. Ljudski. Blizu.',
      },
      values: {
        eyebrow: 'Naše vrijednosti',
        title: 'Za šta se zalažemo',
        items: [
          {
            icon: 'heart',
            title: 'Dostojanstvo i samoodređenje',
            text: 'Poštujemo lične odluke i životne navike.',
          },
          {
            icon: 'award',
            title: 'Stručnost',
            text: 'Cijenimo kvalifikovano osoblje, strukturisano uvođenje u posao i stalno usavršavanje.',
          },
          {
            icon: 'users',
            title: 'Saradnja',
            text: 'Podstičemo otvorenu razmjenu s pacijentima, porodicom i profesionalnim partnerima.',
          },
          {
            icon: 'clip',
            title: 'Odgovornost',
            text: 'Njegu planiramo razumljivo i pridržavamo se važećih zahtjeva kvaliteta.',
          },
        ],
      },
      band: {
        label: 'Naš standard',
        items: [
          { icon: 'heart', label: 'Sa srcem' },
          { icon: 'award', label: 'Stručnost' },
          { icon: 'home', label: 'Briga' },
        ],
        slogan: ['Stručna njega.', 'Više kvaliteta života. Kod kuće.'],
      },
      team: {
        eyebrow: 'Naš tim',
        title: 'Vaše kontakt osobe',
        text: 'Lične kontakt osobe su nam važne. Upoznajte ljude koji u DELISON-u nose odgovornost.',
      },
      area: {
        eyebrow: 'Područje usluga',
        title: 'Tu smo za Vas na istoku i jugoistoku Berlina',
        text: 'Naše područje kućne njege obuhvata prije svega Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg i odabrane susjedne dijelove Neuköllna. Da li je njega moguća u Vašem mjestu stanovanja, rado ćemo lično provjeriti.',
        caption: 'Šematski prikaz · nije obavezujuće obećanje za cijelo područje',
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
          'Prelazak na kućnu njegu: DELISON je kontakt za bolnice, socijalne službe, službe za otpust, ljekare i rehabilitacijske ustanove u Berlinu.',
      },
      hero: {
        eyebrow: 'Saradnja i prelazak',
        title: 'Za bolnice i partnere',
        cta: 'Zatražite prelazak',
        ctaSecondary: 'Razgovarajte o saradnji',
        text: 'Dobro pripremljen prelazak ključan je za prelazak na kućnu njegu. DELISON želi biti kontakt za bolnice, socijalne službe, službe za otpust, ljekare, rehabilitacijske ustanove i druge partnere u zbrinjavanju.',
      },
      facts: {
        title: 'Ukratko',
        items: [
          'Kontakt za prelazak i saradnju',
          'Usklađivanje s rukovodiocem službe njege (PDL)',
          'Potrebe, kapaciteti i početak planiraju se zajedno',
          'Medicinska dokumentacija samo sigurnim putem',
        ],
      },
      partners: {
        eyebrow: 'Vaše kontakt osobe u DELISON-u',
        title: 'Za koga smo tu',
        items: [
          { icon: 'steth', label: 'Bolnice' },
          { icon: 'users', label: 'Socijalne službe' },
          { icon: 'clip', label: 'Službe za otpust' },
          { icon: 'plus', label: 'Ljekari' },
          { icon: 'home', label: 'Rehabilitacijske ustanove' },
          { icon: 'chat', label: 'Drugi partneri u zbrinjavanju' },
        ],
      },
      process: {
        eyebrow: 'Prelazak',
        title: 'Kako usklađujemo prelazak',
        text: 'Zajedno usklađujemo potrebe za njegom, moguće kapacitete, organizacione uslove i planirani početak.',
        steps: [
          {
            title: 'Zatražite prelazak',
            text: 'Putem formulara ili telefonom – bez medicinske dokumentacije.',
          },
          {
            title: 'Usklađivanje s PDL',
            text: 'Naš rukovodilac službe njege razgovara o potrebama i mogućim kapacitetima.',
          },
          {
            title: 'Provjera uslova',
            text: 'Zajedno pripremiti organizacione uslove i potrebna pomagala.',
          },
          {
            title: 'Planiranje početka',
            text: 'S svim uključenima odrediti planirani početak njege.',
          },
        ],
      },
      documents: {
        title: 'Sigurna razmjena dokumentacije',
        paragraphs: [
          'Medicinska dokumentacija razmjenjuje se isključivo dogovorenim sigurnim putem.',
          'Molimo da putem formulara za upit ne šaljete ljekarske izvještaje, nalaze ni procjene njege. Odgovarajući put dogovaramo s Vama u prvom razgovoru.',
        ],
      },
      services: {
        eyebrow: 'Usluge',
        title: 'Šta možemo preuzeti',
      },
      area: {
        eyebrow: 'Područje usluga',
        title: 'Gdje pružamo njegu',
        text: 'Naše područje kućne njege obuhvata prije svega Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg i odabrane susjedne dijelove Neuköllna. Da li je njega moguća u mjestu stanovanja Vaše pacijentice ili pacijenta, provjeravamo za svaki slučaj posebno.',
        caption: 'Šematski prikaz · nije obavezujuće obećanje za cijelo područje',
      },
      request: {
        eyebrow: 'Upit za prelazak',
        title: 'Zatražite prelazak',
        text: 'Navedite nam kontakt osobu, način kontakta i oblast usluge – naš rukovodilac službe njege javit će se radi usklađivanja. Molimo da putem formulara ne šaljete podatke o pacijentima ni medicinsku dokumentaciju.',
      },
    },

    kontakt: {
      meta: {
        title: 'Kontakt i upit za njegu | DELISON Berlin',
        description:
          'Kontakt s DELISON službom njege u Berlinu: zatražite njegu, postavite pitanja o uslugama ili započnite karijeru kod nas. Sljedeće korake razgovaramo s Vama lično.',
      },
      hero: {
        eyebrow: 'Kontakt',
        title: 'Tu smo za Vas',
        text: 'Imate pitanja o našim uslugama, želite zatražiti njegu ili se profesionalno uključiti u DELISON? Slobodno nas kontaktirajte. Sljedeće korake razgovaramo s Vama lično.',
      },
      quick: {
        title: 'Direktan kontakt',
      },
      routes: {
        eyebrow: 'Vaš zahtjev',
        title: 'Kako Vam možemo pomoći?',
        items: [
          {
            icon: 'heart',
            title: 'Zatražite njegu',
            text: 'Za osobe kojima je potrebna njega i njihove porodice: zajedno utvrđujemo Vaše potrebe i sljedeće korake.',
            href: '#anfrage',
            cta: 'Na formular za upit',
          },
          {
            icon: 'steth',
            title: 'Bolnice i partneri',
            text: 'Za bolnice, socijalne službe i službe za otpust: uskladite prelazak na kućnu njegu.',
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
        text: 'Popunite kratki formular – javit ćemo Vam se lično. Za prvi upit dovoljno je nekoliko podataka.',
        detailsTitle: 'Kontakt podaci',
      },
    },

    karriere: {
      meta: {
        title: 'Poslovi u njezi Berlin | Karijera u DELISON-u',
        description:
          'Profesionalne mogućnosti u kućnoj njezi i vanbolničkoj intenzivnoj njezi u Berlinu. Upoznajte DELISON.',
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
          'Nije potrebno propratno pismo ni biografija',
          'Kućna njega i vanbolnička intenzivna njega',
          'Odgovor putem kontakt podataka koje navedete',
        ],
      },
      profiles: {
        eyebrow: 'Naši profili poslova',
        title: 'Gdje se možete uključiti',
        openBadge: 'Otvorena pozicija',
        requirementsLabel: 'Uslovi',
        cta: 'Prijavite se za ovaj profil',
      },
      benefits: {
        eyebrow: 'Šta želimo ponuditi',
        title: 'Tim u kojem ćete se dobro osjećati',
        items: [
          {
            icon: 'clip',
            title: 'Strukturisano uvođenje u posao',
            text: 'Planiran početak na novim zadacima.',
          },
          {
            icon: 'user',
            title: 'Lične kontakt osobe',
            text: 'Stalne kontakt osobe za Vaša pitanja.',
          },
          {
            icon: 'check',
            title: 'Stručni razvoj',
            text: 'Prostor za stručno usavršavanje.',
          },
          {
            icon: 'heart',
            title: 'Saradnja s poštovanjem',
            text: 'Odnos uvažavanja u timu.',
          },
        ],
      },
      process: {
        eyebrow: 'Kako se prijaviti',
        title: 'U tri koraka do DELISON-a',
        steps: [
          { title: 'Odaberite profil posla', text: 'Odaberite oblast koja Vam odgovara.' },
          {
            title: 'Pošaljite kratku prijavu',
            text: 'Samo nekoliko podataka – bez propratnog pisma i biografije.',
          },
          {
            title: 'Dobijte odgovor',
            text: 'Javit ćemo Vam se putem kontakt podataka koje ste naveli.',
          },
        ],
      },
      form: {
        eyebrow: 'Kratka prijava',
        title: 'Prijavite se sada',
        text: 'Ne trebate propratno pismo ni biografiju. Dovoljno je nekoliko podataka – o svemu ostalom razgovaramo lično.',
        callUs: 'Radije lično? Nazovite nas:',
      },
    },
  },
}
