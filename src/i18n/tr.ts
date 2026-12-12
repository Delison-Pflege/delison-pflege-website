import type { Dictionary } from './dictionaries'

/**
 * Türkçe (Turkish). Translated from the German reference (src/i18n/de/). German official terms
 * are kept in brackets. Native-speaker review recommended before launch.
 */
export const tr: Dictionary = {
  meta: {
    siteTitle: 'DELISON Bakım Hizmeti Berlin | Evde Bakım ve Yoğun Bakım',
    siteDescription:
      'Berlin’de DELISON bakım hizmeti – bireysel evde bakım, tedavi amaçlı bakım ve hastane dışı yoğun bakım. Bizimle kişisel olarak iletişime geçin.',
  },
  claim: 'Güvenle bakım. Kişisel destek.',
  footerTagline: 'Berlin’de evde bakım ve hastane dışı yoğun bakım.',

  nav: {
    home: 'Ana sayfa',
    services: 'Hizmetler',
    about: 'Hakkımızda',
    career: 'Kariyer',
    contact: 'İletişim',
    partners: 'Hastaneler ve ortaklar için',
    imprint: 'Künye',
    privacy: 'Gizlilik',
  },

  services: {
    intensivpflege: {
      label: 'Hastane dışı yoğun bakım',
      tag: 'Birebir bakım',
      teaser:
        'Yoğun bakıma ihtiyaç duyan kişiler için evde bireysel birebir bakım. Tüm ilgililerle birlikte bakımı kişisel ihtiyaçlara göre şekillendiriyoruz.',
    },
    haeuslichePflege: {
      label: 'Evde bakım',
      tag: 'SGB XI kapsamında',
      teaser:
        'Bağımsızlık ve yaşam kalitesi mümkün olduğunca uzun süre korunsun diye günlük yaşamda ve kişisel bakımda destek.',
    },
    behandlungspflege: {
      label: 'Tedavi amaçlı bakım',
      tag: 'SGB V kapsamında',
      teaser:
        'Doktor tarafından reçete edilen bakım uygulamaları evde – bireysel ihtiyaçlara ve tıbbi talimatlara uygun olarak.',
    },
  },

  serviceDetails: {
    behandlung: {
      title: 'Tedavi amaçlı bakım',
      text: 'Doktor reçetesine göre ilaç verme, iğne, yara bakımı ve diğer tıbbi hizmetler.',
    },
    koerper: {
      title: 'Kişisel bakım',
      text: 'Vücut bakımı, giyinme ve soyunma, hareket ve günlük bakımda destek.',
    },
    betreuung: {
      title: 'Refakat ve rahatlatma',
      text: 'Günlük yaşamı kolaylaştırmak için arkadaşlık, aktivasyon ve bireysel destek.',
    },
    haushalt: {
      title: 'Ev işlerinde destek',
      text: 'Alışveriş, yemek, temizlik, çamaşır ve diğer ev işlerinde yardım.',
    },
    aki: {
      title: 'Hastane dışı yoğun bakım',
      text: 'Kendi evinizde bireysel birebir bakım – profesyonel, güvenli ve kişisel.',
    },
    beratung: {
      title: 'Kişisel danışmanlık',
      text: 'Bakım, hizmetler ve olası haklar hakkında bireysel ilk danışmanlık ve destek.',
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
    'Neukölln’ün bazı bölgeleri',
  ],
  areaMap: {
    label: 'Berlin’in doğusu ve güneydoğusundaki hizmet bölgesinin şematik haritası',
    neukoelln: 'Neukölln (bazı bölgeler)',
  },

  jobs: {
    pfkAmbulant: {
      title: 'Uzman hemşire (k/e/d)',
      area: 'Evde bakım',
      description:
        'Bakım uygulamalarının yapılması ve belgelenmesi, hastalar ve yakınlarıyla iş birliği.',
      requirements: ['Tanınmış bir hemşirelik mesleki eğitimi', 'Göreve göre ehliyet'],
    },
    pfkIntensiv: {
      title: 'Uzman hemşire (k/e/d)',
      area: 'Hastane dışı yoğun bakım',
      description: 'Yoğun bakıma ihtiyaç duyan kişilerin bireysel bakımı.',
      requirements: [
        'Tanınmış bir hemşirelik mesleki eğitimi',
        'Görev için gerekli AKI yeterliliği veya onaylanmış bir eğitim imkânı',
      ],
    },
    pflegehilfe: {
      title: 'Bakım yardımcısı (k/e/d)',
      area: 'Evde bakım',
      description:
        'Yeterliliğinize ve talimatlara göre, kararlaştırılan bakım ve günlük işlerde destek.',
      requirements: [],
    },
  },

  teamRoles: {
    gf: 'Genel müdür',
    pdl: 'Bakım hizmeti müdürü (PDL)',
    stvPdl: 'Bakım hizmeti müdür yardımcısı',
  },

  options: {
    requestService: {
      intensivpflege: 'Hastane dışı yoğun bakım',
      haeuslichePflege: 'Evde bakım',
      behandlungspflege: 'Tedavi amaçlı bakım',
      allgemein: 'Genel talep',
    },
    applicationArea: {
      pfkAmbulant: 'Uzman hemşire – evde bakım',
      pfkIntensiv: 'Uzman hemşire – hastane dışı yoğun bakım',
      pflegehilfe: 'Bakım yardımcısı – evde bakım',
      initiativ: 'Açık başvuru',
    },
  },

  ui: {
    skipLink: 'İçeriğe geç',
    logoLabel: 'DELISON bakım hizmeti – ana sayfaya',
    logoSubline: 'Bakım hizmeti',
    logoSublineFooter: 'Pflegedienst GmbH',
    mainNav: 'Ana menü',
    mobileNav: 'Mobil menü',
    menu: 'Menü',
    close: 'Kapat',
    call: 'Ara',
    callNumber: 'Ara:',
    requestCare: 'Bakım talep edin',
    apply: 'Hemen başvurun',
    learnMore: 'Daha fazla bilgi',
    about: 'hakkında',
    step: 'Adım',
    breadcrumb: 'Konum',
    language: 'Dil seçin',
    footerServices: 'Hizmetler',
    footerCompany: 'DELISON',
    footerContact: 'İletişim',
    footerLegal: 'Yasal bilgiler',
    contact: {
      phone: 'Telefon',
      fax: 'Faks',
      email: 'E-posta',
      address: 'Adres',
      officeHours: 'Çalışma saatleri',
      showMap: 'Haritada göster',
      mapNewTab: '(OpenStreetMap yeni sekmede açılır)',
    },
    emergency:
      'Bu iletişim formu tıbbi acil durumlar için değildir. Hayati tehlike durumunda 112’yi arayın.',
    otherServices: {
      eyebrow: 'Diğer hizmetler',
      title: 'DELISON’un diğer hizmetleri',
    },
    requestEyebrow: 'Talep',
    yourRequest: 'Talebiniz',
    examples: 'Örnekler',
    districtsLabel: 'Hizmet bölgesindeki semtler',
    servicesListLabel: 'Hizmetlerimiz',
    jobProfilesLabel: 'İş profillerimiz',
  },

  forms: {
    common: {
      optional: '(isteğe bağlı)',
      required: 'Zorunlu alanlar * ile işaretlenmiştir.',
      choose: 'Lütfen seçin',
      contact: 'Telefon veya e-posta',
      privacyLinkPrefix: 'Veri koruma hakkında bilgileri şurada bulabilirsiniz:',
      privacyLink: 'Gizlilik politikası',
      sending: 'Gönderiliyor …',
      errorSummary: 'Lütfen bilgilerinizi kontrol edin.',
      errorContactMissing: 'Lütfen bir telefon numarası veya e-posta adresi girin.',
      errorContactInvalid: 'Lütfen geçerli bir telefon numarası veya e-posta adresi girin.',
    },
    request: {
      title: 'Bakım talep edin',
      intro: 'Bağlayıcı değildir – sizinle kişisel olarak iletişime geçeceğiz.',
      requesterLegend: 'Şu sıfatla talep ediyorum',
      requesterPrivate: 'Bakıma ihtiyacı olan kişi veya yakını',
      requesterPartner: 'Hastane veya ortak',
      name: 'Ad soyad',
      service: 'İstenen hizmet',
      postalCode: 'Posta kodu',
      callbackTime: 'Geri arama zamanı',
      callbackPlaceholder: 'örn. öğleden önce',
      privacyNotice:
        'Lütfen bu form üzerinden tıbbi belge veya gizli sağlık bilgisi göndermeyin.',
      noCommitment: 'Formu göndermek henüz bir bakım taahhüdü anlamına gelmez.',
      submit: 'Talebi gönder',
      successTitle: 'Talep gönderildi',
      success:
        'Talebiniz için teşekkür ederiz. Sizinle kişisel olarak iletişime geçeceğiz. Bu henüz bir bakım taahhüdü anlamına gelmez.',
      errorRequester: 'Lütfen hangi sıfatla talep ettiğinizi seçin.',
      errorName: 'Lütfen adınızı girin.',
      errorService: 'Lütfen bir hizmet seçin.',
      errorPostalCode: 'Lütfen beş haneli bir posta kodu girin.',
      errorRateLimit:
        'Kısa sürede birkaç talep gönderdiniz. Lütfen daha sonra tekrar deneyin veya bizi arayın.',
      errorSend:
        'Talebiniz şu anda gönderilemedi. Lütfen daha sonra tekrar deneyin veya bizimle telefonla iletişime geçin.',
    },
    application: {
      title: 'Kısa başvurunuz',
      firstName: 'Ad',
      lastName: 'Soyad',
      area: 'İstenen çalışma alanı',
      qualification: 'Yeterlilik',
      qualificationPlaceholder: 'örn. uzman hemşire',
      startDate: 'Başlangıç tarihi',
      startDatePlaceholder: 'örn. şubattan itibaren',
      privacyNotice:
        'Lütfen sağlık durumunuz, dininiz veya medeni durumunuz hakkında bilgi vermeyin – bu bilgilere ihtiyacımız yok.',
      noDocuments: 'Ön yazı veya özgeçmiş gerekmez.',
      submit: 'Başvuruyu gönder',
      successTitle: 'Başvuru gönderildi',
      success:
        'Başvurunuz için teşekkür ederiz. Verdiğiniz iletişim bilgileri üzerinden size geri döneceğiz.',
      errorFirstName: 'Lütfen adınızı girin.',
      errorLastName: 'Lütfen soyadınızı girin.',
      errorArea: 'Lütfen bir çalışma alanı seçin.',
      errorRateLimit: 'Kısa sürede birkaç başvuru gönderdiniz. Lütfen daha sonra tekrar deneyin.',
      errorSend:
        'Başvurunuz şu anda gönderilemedi. Lütfen daha sonra tekrar deneyin veya bizi arayın.',
    },
  },

  notFound: {
    metaTitle: 'Sayfa bulunamadı',
    eyebrow: 'Hata 404',
    title: 'Maalesef bu sayfa mevcut değil',
    text: 'Adres değişmiş ya da bir yazım hatası olmuş olabilir. Buradan kolayca devam edebilirsiniz:',
    home: 'Ana sayfaya',
  },

  legal: {
    imprintTitle: 'Künye (Impressum)',
    privacyTitle: 'Gizlilik politikası',
    imprintDescription: 'DELISON Pflegedienst GmbH, Berlin künyesi.',
    privacyDescription: 'DELISON Pflegedienst GmbH, Berlin gizlilik politikası.',
    germanOnly:
      'Bu sayfa yalnızca Almanca olarak mevcuttur. Hukuken bağlayıcı olan Almanca metindir. Sorularınız olursa size kişisel olarak açıklamaktan memnuniyet duyarız.',
  },

  pages: {
    home: {
      hero: {
        eyebrow: 'Berlin’de evde bakım',
        title: 'Güvenle bakım. Kişisel destek.',
        text: 'DELISON, Berlin’de bireysel evde bakım ve hastane dışı yoğun bakım demektir. İnsanlara en rahat hissettikleri yerde, yani kendi evlerinde eşlik etmek istiyoruz. Bunu yaparken mesleki yetkinliği saygı, insanlık ve kişisel ilgiyle birleştiriyoruz.',
        badge: {
          title: 'Kişisel muhataplar',
          text: 'İhtiyacınızı sizinle bireysel olarak görüşüyoruz.',
        },
      },
      services: {
        eyebrow: 'Hizmetlerimiz',
        title: 'İhtiyacınıza göre şekillenen bakım',
        detailTitle: 'Hizmetlerimiz ayrıntılı olarak',
        detailText: 'Bireysel bakım ve destek – güvenilir, kişisel ve yakın.',
      },
      values: {
        eyebrow: 'Bizim için önemli olan',
        title: 'Güvenilir, ihtiyaca uygun ve insancıl',
        more: 'DELISON hakkında daha fazla',
        text: 'Kişisel muhataplar, saygılı davranış, anlaşılır bakım planlaması ve yakınlar, doktorlar ve diğer ilgililerle yakın iş birliği. Amacımız güvenilir ve ihtiyaca uygun bir bakımdır.',
        items: [
          {
            icon: 'user',
            title: 'Kişisel muhataplar',
            text: 'Durumunuzu bilen sabit iletişim kişileri.',
          },
          {
            icon: 'heart',
            title: 'Saygılı davranış',
            text: 'Onur, kendi kararını verme ve yaşam alışkanlıklarınız önemlidir.',
          },
          {
            icon: 'clip',
            title: 'Anlaşılır bakım planlaması',
            text: 'Şeffaf şekilde planlanır ve sizinle kararlaştırılır.',
          },
          {
            icon: 'users',
            title: 'Yakın iş birliği',
            text: 'Yakınlar, doktorlar ve diğer ilgililerle.',
          },
        ],
      },
      steps: {
        eyebrow: 'Süreç',
        title: 'Birkaç adımda bakıma',
        items: [
          { title: 'İletişime geçin', text: 'Telefonla veya talep formu üzerinden.' },
          {
            title: 'İhtiyacı görüşelim',
            text: 'Hangi desteğe ihtiyacınız olduğunu birlikte netleştiriyoruz.',
          },
          {
            title: 'Koşulları netleştirelim',
            text: 'Reçete, bakım derecesi (Pflegegrad) ve masrafların karşılanması.',
          },
          { title: 'Bakım başlasın', text: 'Bireysel olarak planlanır – kapasite olduğunda.' },
        ],
        note: 'Talep bağlayıcı değildir. Bakım taahhüdü ancak kişisel görüşme ve koşulların incelenmesinden sonra verilir.',
      },
      area: {
        eyebrow: 'Hizmet bölgesi',
        title: 'Size yakın bakım',
        text: 'Evde bakım hizmet bölgemiz özellikle Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg ve Neukölln’ün seçilmiş komşu bölgelerini kapsar. Oturduğunuz yerde bakım mümkün olup olmadığını sizinle kişisel olarak netleştiririz.',
        cta: 'Adresimde bakım mümkün mü?',
        caption: 'Şematik gösterim · tüm bölge için bağlayıcı bir taahhüt değildir',
      },
      career: {
        eyebrow: 'Kariyer',
        title: 'Bakımı birlikte şekillendirelim',
        text: 'Uzmanlığınızı yeni bir bakım hizmetine katmak ister misiniz? DELISON’u tanıyın ve kariyer fırsatlarınızı keşfedin.',
        note: 'Birkaç dakikada kısa başvuru – ön yazı ve özgeçmiş olmadan.',
      },
      contact: {
        eyebrow: 'İletişim',
        title: 'Sizin için buradayız',
        text: 'Hizmetlerimiz hakkında sorularınız mı var ya da bakım talep etmek mi istiyorsunuz? Sonraki adımları sizinle kişisel olarak görüşüyoruz.',
      },
    },

    intensivpflege: {
      meta: {
        title: 'Hastane dışı yoğun bakım Berlin | DELISON',
        description:
          'Evde bireysel birebir yoğun bakım. Bakım ihtiyacını ve hastaneden olası geçişi DELISON ile görüşün.',
      },
      hero: {
        eyebrow: 'Hizmetler · Birebir bakım',
        title: 'Berlin’de hastane dışı yoğun bakım',
        cta: 'Yoğun bakım talep edin',
        ctaSecondary: 'Geçişi görüşün',
        text: 'Yoğun bakım ihtiyacı, etkilenen kişilerin ve yakınlarının hayatını değiştirir. Bireysel birebir bakım konseptimiz, ihtiyaca uygun bakımı tanıdık ev ortamında mümkün kılmayı amaçlar.',
      },
      facts: {
        title: 'Kısaca',
        items: [
          'Kendi evinizde bireysel birebir bakım',
          'Kapsam, belirlenen ihtiyaca ve onaylanan bakıma göre',
          'Hastaneden veya rehabilitasyondan eşlik edilen geçiş',
          '§ 37c SGB V’ye göre koşullar; masraflar hastalık sigortasıyla (Krankenkasse) netleştirilir',
        ],
      },
      audience: {
        eyebrow: 'Kimler için',
        title: 'Bu bakım kimler için uygundur?',
        text: 'Hastane dışı yoğun bakım ihtiyacı doktor tarafından tespit edilmiş kişiler için; örneğin invaziv veya non-invaziv solunum desteği ya da karmaşık hava yolu yönetimi durumunda.',
        examples: [
          'İnvaziv solunum desteği',
          'Non-invaziv solunum desteği',
          'Karmaşık hava yolu yönetimi',
        ],
        note: 'Bakımın uygun olup olmadığı bireysel olarak incelenir.',
      },
      services: {
        eyebrow: 'Olası hizmetler',
        title: 'Bakım neleri kapsayabilir',
        items: [
          'Sağlık durumunun izlenmesi',
          'Solunum cihazı yönetimi',
          'Trakeal kanül yönetimi',
          'Sekresyon yönetimi',
          'Doktor tarafından reçete edilen uygulamalar',
          'Bakım desteği',
          'Yapılandırılmış acil durum yönetimi',
        ],
        note: 'Her durumda reçeteye, yeterliliğe ve bireysel bakım planına göre.',
      },
      oneToOne: {
        eyebrow: 'Bireysel birebir bakım',
        title: 'Kendi evinizde bakım',
        cardCaption: 'Kendi evinizde bireysel bakım',
        paragraphs: [
          'Bakım kendi evinizde yapılır. Gerekli süre, belirlenen ihtiyaca ve onaylanan bakıma göre belirlenir.',
          'Uygun reçete, onay ve personel kapasitesi olduğunda 24 saat bakım mümkündür.',
        ],
      },
      transition: {
        eyebrow: 'Geçiş',
        title: 'Hastaneden veya rehabilitasyondan geçiş',
        cta: 'Geçiş talep edin',
        text: 'Evde bakıma geçişi taburcu yönetimi, tedavi eden doktorlar, yakınlar ve diğer hizmet sağlayıcılarla birlikte hazırlamak istiyoruz.',
        steps: [
          {
            title: 'Koşulları netleştirmek',
            text: 'Tıbbi ve hukuki temeli birlikte incelemek.',
          },
          {
            title: 'Yardımcı araçları ayarlamak',
            text: 'Ev ortamı için gerekli yardımcı araçları hazırlamak.',
          },
          { title: 'Personeli planlamak', text: 'Birebir bakım için personeli planlamak.' },
          {
            title: 'Başlangıcı kararlaştırmak',
            text: 'Bakımın başlangıcını tüm ilgililerle belirlemek.',
          },
        ],
        partnerNote:
          'Hastane, sosyal hizmet veya taburcu yönetimi misiniz? Talep formunda “Hastane veya ortak” seçeneğini seçin. Tıbbi belgeleri yalnızca kararlaştırılmış güvenli bir yol üzerinden paylaşıyoruz.',
      },
      costs: {
        eyebrow: 'Masraflar',
        title: 'Masraflar ve koşullar',
        paragraphs: [
          'Hastane dışı yoğun bakım, özellikle § 37c SGB V’ye göre tıbbi ve hukuki koşulların yerine getirilmesini gerektirir.',
          'Masrafların karşılanması ve tam kapsam, ilgili hastalık sigortasıyla (Krankenkasse) netleştirilmelidir. Bağlayıcı bir taahhüt ancak inceleme sonrasında verilir.',
        ],
      },
      request: {
        eyebrow: 'Talep',
        title: 'Yoğun bakım talep edin',
        text: 'Talebinizi kısaca anlatın – sizinle kişisel olarak iletişime geçer ve sonraki adımları görüşürüz. Lütfen form üzerinden tıbbi belge göndermeyin.',
      },
    },

    haeuslichePflege: {
      meta: {
        title: 'Evde bakım hizmeti Berlin | DELISON',
        description:
          'Berlin’de (Treptow-Köpenick, Marzahn-Hellersdorf ve Lichtenberg) SGB XI kapsamında evde bakım: kişisel bakım, refakat ve ev işlerinde destek. Hemen kişisel danışmanlık alın.',
      },
      hero: {
        eyebrow: 'Hizmetler · SGB XI kapsamında',
        title: 'Berlin’de evde bakım',
        cta: 'Evde bakım talep edin',
        ctaSecondary: 'Kişisel danışmanlık alın',
        text: 'Bakıma muhtaç kişilerin günlük yaşamlarını kendi evlerinde mümkün olduğunca bağımsız sürdürmelerine destek olmak istiyoruz. Bakım; kişisel ihtiyaçlara, mevcut yeteneklere ve bireysel yaşam durumuna göre yönlendirilir.',
      },
      facts: {
        title: 'Kısaca',
        items: [
          'Kendi evinizde destek',
          'SGB XI kapsamında hizmetler',
          'Bakım derecesine (Pflegegrad) göre bakım sigortası (Pflegeversicherung) üzerinden',
          'Olası kişisel katkı payını sözleşmeden önce görüşürüz',
        ],
      },
      services: {
        eyebrow: 'SGB XI kapsamında hizmetler',
        title: 'Günlük yaşamınıza uygun destek',
        items: [
          {
            icon: 'care',
            title: 'Kişisel bakım',
            text: 'Vücut bakımı, giyinme ve soyunma, hareket ve günlük bakımda destek.',
            points: ['Vücut bakımı', 'Giyinme ve soyunma', 'Hareket', 'Beslenme'],
          },
          {
            icon: 'users',
            title: 'Refakat ve rahatlatma',
            text: 'Günlük yaşamı kolaylaştırmak için arkadaşlık, aktivasyon ve bireysel destek.',
            points: ['Bakıma yönelik destek', 'Arkadaşlık ve aktivasyon', 'Günlük yaşamda rahatlama'],
          },
          {
            icon: 'home',
            title: 'Ev işlerinde destek',
            text: 'Alışveriş, yemek, temizlik, çamaşır ve diğer ev işlerinde yardım.',
            points: ['Alışveriş', 'Yemek', 'Temizlik', 'Çamaşır'],
          },
        ],
        note: 'Hizmetleri kararlaştırılan kapsamda sunuyoruz. Hangi desteğin size uygun olduğunu birlikte görüşüyoruz.',
      },
      financing: {
        eyebrow: 'Bakım derecesi ve finansman',
        title: 'Bakım sigortası neleri karşılar?',
        paragraphs: [
          'Bakım derecesine (Pflegegrad) ve kişisel koşullara göre bakım sigortasının (Pflegeversicherung) hizmetlerinden yararlanılabilir.',
          'Sözleşmeden önce ihtiyacı, olası hizmetleri ve gerekirse doğacak kişisel katkı paylarını görüşüyoruz.',
        ],
      },
      consultation: {
        title: 'Kişisel danışmanlık',
        text: 'Bakım, hizmetler ve olası haklar hakkında bireysel ilk danışmanlık ve destek.',
        cta: 'Danışmanlık talep edin',
      },
      request: {
        title: 'Evde bakım talep edin',
        text: 'Hangi konularda destek istediğinizi kısaca anlatın – sizinle kişisel olarak iletişime geçer ve sonraki adımları görüşürüz. Lütfen form üzerinden tıbbi belge göndermeyin.',
      },
    },

    behandlungspflege: {
      meta: {
        title: 'Evde hasta bakımı Berlin | DELISON',
        description:
          'Doktor reçetesine göre evde tedavi amaçlı bakım: ilaç verme, iğne, yara bakımı ve daha fazlası. Berlin’de DELISON bakım hizmeti.',
      },
      hero: {
        eyebrow: 'Hizmetler · SGB V kapsamında',
        title: 'Evde hasta bakımı ve tedavi amaçlı bakım',
        cta: 'Tedavi amaçlı bakım talep edin',
        ctaSecondary: 'Süreç nasıl işler',
        text: 'Tıbben gerekli bakım uygulamaları belirli koşullar altında evde yapılabilir. Tedavi amaçlı bakımı doktor reçetesine ve bireysel gereksinimlere göre düzenliyoruz.',
      },
      facts: {
        title: 'Kısaca',
        items: [
          'Doktor reçetesine dayanarak',
          'SGB V kapsamında hizmetler',
          'Kendi evinizde',
          'Gerekirse hastalık sigortasının (Krankenkasse) onayı',
        ],
      },
      services: {
        eyebrow: 'SGB V kapsamında olası hizmetler',
        title: 'Tedavi amaçlı bakım neleri kapsayabilir',
        intro: 'Doktor reçetesine göre ilaç verme, iğne, yara bakımı ve diğer tıbbi hizmetler.',
        items: [
          'İlaç verme',
          'İğne',
          'Kan şekeri ölçümü',
          'Yara bakımı ve pansuman',
          'Kompresyon tedavisi',
          'Reçete edilen diğer uygulamalar',
        ],
        note: 'Mesleki ve sözleşmesel koşullar çerçevesinde.',
      },
      process: {
        eyebrow: 'Süreç',
        title: 'Reçeteden bakıma',
        steps: [
          {
            title: 'Doktor reçetesi',
            text: 'Doktorunuz evde hasta bakımını reçete eder.',
          },
          {
            title: 'Onayın netleştirilmesi',
            text: 'Gerekirse hastalık sigortasından (Krankenkasse) onay alınır.',
          },
          {
            title: 'Evde bakım',
            text: 'Reçete edilen uygulamaları evinizde yaparız.',
          },
        ],
      },
      costs: {
        eyebrow: 'Masraflar',
        title: 'Reçete ve masrafların karşılanması',
        paragraphs: [
          'Bakım, doktor reçetesine ve geçerli hukuki koşullara göre düzenlenir.',
          'Gerekirse hastalık sigortasının (Krankenkasse) onayı alınmalıdır.',
        ],
      },
      request: {
        title: 'Tedavi amaçlı bakım talep edin',
        text: 'Bir reçete mi aldınız ya da evde hasta bakımının sizin için uygun olup olmadığını mı öğrenmek istiyorsunuz? Sizinle kişisel olarak iletişime geçeceğiz. Lütfen reçeteyi form üzerinden göndermeyin.',
      },
    },

    ueberUns: {
      meta: {
        title: 'Hakkımızda – Berlin’de evde bakım hizmeti | DELISON',
        description:
          'DELISON Pflegedienst GmbH: Berlin’de evde bakım ve hastane dışı yoğun bakım – onur, uzmanlık ve kişisel yakınlıkla. Bizi tanıyın.',
      },
      hero: {
        eyebrow: 'Hakkımızda',
        title: 'DELISON – sorumlulukla bakım',
        cta: 'İletişime geçin',
        ctaSecondary: 'DELISON’da kariyer',
        text: 'DELISON Pflegedienst GmbH, Berlin’de yeni kurulmuş bir bakım şirketidir. Amacımız profesyonel evde bakımı kişisel yakınlık ve sorumlu bir organizasyonla birleştirmektir. Bakımlarını bize emanet eden insanların bireysel ihtiyaçları odağımızdadır.',
      },
      claim: {
        label: 'İlkemiz',
        title: 'Güvenle bakım. Kişisel destek.',
        line: 'Bireysel. İnsancıl. Yakın.',
      },
      values: {
        eyebrow: 'Değerlerimiz',
        title: 'Neyi savunuyoruz',
        items: [
          {
            icon: 'heart',
            title: 'Onur ve kendi kararını verme',
            text: 'Kişisel kararlara ve yaşam alışkanlıklarına saygı duyarız.',
          },
          {
            icon: 'award',
            title: 'Uzmanlık',
            text: 'Nitelikli personele, yapılandırılmış işe alıştırmaya ve sürekli gelişime önem veririz.',
          },
          {
            icon: 'users',
            title: 'İş birliği',
            text: 'Hastalar, yakınlar ve profesyonel ortaklarla açık iletişimi destekleriz.',
          },
          {
            icon: 'clip',
            title: 'Sorumluluk',
            text: 'Bakımı anlaşılır şekilde planlar ve geçerli kalite gereksinimlerine uyarız.',
          },
        ],
      },
      band: {
        label: 'İddiamız',
        items: [
          { icon: 'heart', label: 'Yürekten' },
          { icon: 'award', label: 'Yetkinlik' },
          { icon: 'home', label: 'Özen' },
        ],
        slogan: ['Profesyonel bakım.', 'Daha fazla yaşam kalitesi. Evde.'],
      },
      team: {
        eyebrow: 'Ekibimiz',
        title: 'Muhataplarınız',
        text: 'Kişisel muhataplar bizim için önemlidir. DELISON’da sorumluluk taşıyan kişileri tanıyın.',
      },
      area: {
        eyebrow: 'Hizmet bölgesi',
        title: 'Berlin’in doğusunda ve güneydoğusunda sizin için buradayız',
        text: 'Evde bakım hizmet bölgemiz özellikle Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg ve Neukölln’ün seçilmiş komşu bölgelerini kapsar. Oturduğunuz yerde bakım mümkün olup olmadığını sizinle kişisel olarak netleştiririz.',
        caption: 'Şematik gösterim · tüm bölge için bağlayıcı bir taahhüt değildir',
      },
      cta: {
        title: 'Bizi tanıyın',
        button: 'İletişime geçin',
        text: 'Hizmetlerimiz hakkında sorularınız mı var ya da ekibin bir parçası olmak mı istiyorsunuz? Görüşmeyi dört gözle bekliyoruz.',
      },
    },

    kooperationspartner: {
      meta: {
        title: 'Hastaneler ve ortaklar için | DELISON Berlin',
        description:
          'Evde bakıma geçiş: DELISON, Berlin’de hastaneler, sosyal hizmetler, taburcu yönetimi, doktorlar ve rehabilitasyon kurumları için muhataptır.',
      },
      hero: {
        eyebrow: 'İş birliği ve geçiş',
        title: 'Hastaneler ve ortaklar için',
        cta: 'Geçiş talep edin',
        ctaSecondary: 'İş birliğini görüşün',
        text: 'İyi hazırlanmış bir geçiş, evde bakıma geçişte belirleyicidir. DELISON; hastaneler, sosyal hizmetler, taburcu yönetimi, doktorlar, rehabilitasyon kurumları ve diğer bakım ortakları için bir muhatap olmak istiyor.',
      },
      facts: {
        title: 'Kısaca',
        items: [
          'Geçiş ve iş birliği için muhatap',
          'Bakım hizmeti müdürü (PDL) ile koordinasyon',
          'İhtiyaç, kapasite ve başlangıç birlikte planlanır',
          'Tıbbi belgeler yalnızca güvenli bir yol üzerinden',
        ],
      },
      partners: {
        eyebrow: 'DELISON’daki muhataplarınız',
        title: 'Kimler için buradayız',
        items: [
          { icon: 'steth', label: 'Hastaneler' },
          { icon: 'users', label: 'Sosyal hizmetler' },
          { icon: 'clip', label: 'Taburcu yönetimi' },
          { icon: 'plus', label: 'Doktorlar' },
          { icon: 'home', label: 'Rehabilitasyon kurumları' },
          { icon: 'chat', label: 'Diğer bakım ortakları' },
        ],
      },
      process: {
        eyebrow: 'Geçiş',
        title: 'Geçişi nasıl koordine ediyoruz',
        text: 'Bakım ihtiyacını, olası kapasiteleri, organizasyonel koşulları ve planlanan başlangıcı birlikte kararlaştırıyoruz.',
        steps: [
          {
            title: 'Geçiş talep edin',
            text: 'Form üzerinden veya telefonla – tıbbi belge olmadan.',
          },
          {
            title: 'PDL ile koordinasyon',
            text: 'Bakım hizmeti müdürümüz bakım ihtiyacını ve olası kapasiteyi görüşür.',
          },
          {
            title: 'Koşulları netleştirmek',
            text: 'Organizasyonel koşulları ve gerekli yardımcı araçları birlikte hazırlamak.',
          },
          {
            title: 'Başlangıcı planlamak',
            text: 'Planlanan bakım başlangıcını tüm ilgililerle belirlemek.',
          },
        ],
      },
      documents: {
        title: 'Belgelerin güvenli paylaşımı',
        paragraphs: [
          'Tıbbi belgeler yalnızca kararlaştırılmış güvenli bir yol üzerinden paylaşılır.',
          'Lütfen doktor raporlarını, bulguları veya bakım değerlendirmelerini talep formu üzerinden göndermeyin. Uygun yolu ilk görüşmede sizinle kararlaştırırız.',
        ],
      },
      services: {
        eyebrow: 'Hizmetler',
        title: 'Neleri üstlenebiliriz',
      },
      area: {
        eyebrow: 'Hizmet bölgesi',
        title: 'Nerede bakım veriyoruz',
        text: 'Evde bakım hizmet bölgemiz özellikle Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg ve Neukölln’ün seçilmiş komşu bölgelerini kapsar. Hastanızın oturduğu yerde bakımın mümkün olup olmadığını vaka bazında netleştiririz.',
        caption: 'Şematik gösterim · tüm bölge için bağlayıcı bir taahhüt değildir',
      },
      request: {
        eyebrow: 'Geçiş talebi',
        title: 'Geçiş talep edin',
        text: 'Bize bir muhatap kişi, iletişim yolu ve hizmet alanını bildirin – bakım hizmeti müdürümüz koordinasyon için sizinle iletişime geçer. Lütfen form üzerinden hasta bilgisi veya tıbbi belge göndermeyin.',
      },
    },

    kontakt: {
      meta: {
        title: 'İletişim ve bakım talebi | DELISON Berlin',
        description:
          'Berlin’deki DELISON bakım hizmeti ile iletişim: bakım talep edin, hizmetler hakkında soru sorun veya kariyerinize bizimle başlayın. Sonraki adımları sizinle kişisel olarak görüşüyoruz.',
      },
      hero: {
        eyebrow: 'İletişim',
        title: 'Sizin için buradayız',
        text: 'Hizmetlerimiz hakkında sorularınız mı var, bakım talep etmek mi ya da DELISON’da çalışmak mı istiyorsunuz? Bizimle iletişime geçmekten çekinmeyin. Sonraki adımları sizinle kişisel olarak görüşüyoruz.',
      },
      quick: {
        title: 'Doğrudan ulaşın',
      },
      routes: {
        eyebrow: 'Talebiniz',
        title: 'Size nasıl yardımcı olabiliriz?',
        items: [
          {
            icon: 'heart',
            title: 'Bakım talep edin',
            text: 'Etkilenen kişiler ve yakınları için: ihtiyacınızı ve sonraki adımları birlikte netleştiriyoruz.',
            href: '#anfrage',
            cta: 'Talep formuna',
          },
          {
            icon: 'steth',
            title: 'Hastaneler ve ortaklar',
            text: 'Hastaneler, sosyal hizmetler ve taburcu yönetimi için: evde bakıma geçişi koordine edin.',
            href: '/kooperationspartner/',
            cta: 'Ortaklar sayfasına',
          },
          {
            icon: 'users',
            title: 'Başvuru',
            text: 'Uzman hemşireler ve bakım yardımcıları için: DELISON’u tanıyın ve kısaca, kolayca başvurun.',
            href: '/karriere/',
            cta: 'Kariyer sayfasına',
          },
        ],
      },
      form: {
        eyebrow: 'Bakım talebi',
        title: 'Bize yazın',
        text: 'Kısa formu doldurun – sizinle kişisel olarak iletişime geçeceğiz. İlk talep için birkaç bilgi yeterlidir.',
        detailsTitle: 'İletişim bilgileri',
      },
    },

    karriere: {
      meta: {
        title: 'Berlin’de bakım işleri | DELISON’da kariyer',
        description:
          'Berlin’de evde bakım ve hastane dışı yoğun bakımda kariyer fırsatları. DELISON’u tanıyın.',
      },
      hero: {
        eyebrow: 'Kariyer',
        title: 'Bakımı birlikte şekillendirelim',
        ctaSecondary: 'İş profillerine bakın',
        text: 'Mesleki yetkinliğin ve insancıl yaklaşımın önemli olduğu bir kariyer mi arıyorsunuz? DELISON’da sorumluluk alan ve bakımı birlikte geliştiren bir ekip kurmak istiyoruz.',
      },
      facts: {
        title: 'Başvurunuz',
        items: [
          'Birkaç dakikada kısa başvuru',
          'Ön yazı veya özgeçmiş gerekmez',
          'Evde bakım ve hastane dışı yoğun bakım',
          'Verdiğiniz iletişim bilgileri üzerinden geri dönüş',
        ],
      },
      profiles: {
        eyebrow: 'İş profillerimiz',
        title: 'Nerede katkı sağlayabilirsiniz',
        openBadge: 'Açık pozisyon',
        requirementsLabel: 'Koşullar',
        cta: 'Bu profile başvurun',
      },
      benefits: {
        eyebrow: 'Sunmak istediklerimiz',
        title: 'Kendinizi iyi hissedeceğiniz bir ekip',
        items: [
          {
            icon: 'clip',
            title: 'Yapılandırılmış işe alıştırma',
            text: 'Yeni görevlerinize planlı bir başlangıç.',
          },
          {
            icon: 'user',
            title: 'Kişisel muhataplar',
            text: 'Sorularınız için sabit iletişim kişileri.',
          },
          {
            icon: 'check',
            title: 'Mesleki gelişim',
            text: 'Mesleki olarak gelişmek için alan.',
          },
          {
            icon: 'heart',
            title: 'Saygılı iş birliği',
            text: 'Ekipte takdir eden bir ortam.',
          },
        ],
      },
      process: {
        eyebrow: 'Nasıl başvurulur',
        title: 'Üç adımda DELISON’a',
        steps: [
          { title: 'İş profilini seçin', text: 'Size uygun alanı seçin.' },
          {
            title: 'Kısa başvuru gönderin',
            text: 'Sadece birkaç bilgi – ön yazı ve özgeçmiş olmadan.',
          },
          {
            title: 'Geri dönüş alın',
            text: 'Verdiğiniz iletişim bilgileri üzerinden size geri döneceğiz.',
          },
        ],
      },
      form: {
        eyebrow: 'Kısa başvuru',
        title: 'Hemen başvurun',
        text: 'Ön yazıya veya özgeçmişe ihtiyacınız yok. Birkaç bilgi yeterli – geri kalan her şeyi kişisel olarak görüşürüz.',
        callUs: 'Kişisel görüşmeyi mi tercih edersiniz? Bizi arayın:',
      },
    },
  },
}
