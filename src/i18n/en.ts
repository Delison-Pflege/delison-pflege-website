import type { Dictionary } from './dictionaries'

/**
 * English. Translated from the German reference (src/i18n/de/). German official terms
 * (Pflegegrad, Krankenkasse, SGB …) are kept in brackets because visitors meet them in letters
 * from insurers and authorities. Native-speaker review recommended before launch.
 */
export const en: Dictionary = {
  meta: {
    siteTitle: 'DELISON Home Care Berlin | Home Care & Intensive Care',
    siteDescription:
      'DELISON home care service in Berlin – individual home care, medical treatment care and out-of-hospital intensive care. Get in touch personally.',
  },
  claim: 'Safely cared for. Personally supported.',
  footerTagline: 'Home care and out-of-hospital intensive care in Berlin.',

  nav: {
    home: 'Home',
    services: 'Services',
    about: 'About us',
    career: 'Careers',
    contact: 'Contact',
    partners: 'For hospitals & partners',
    imprint: 'Legal notice',
    privacy: 'Privacy',
  },

  services: {
    intensivpflege: {
      label: 'Out-of-hospital intensive care',
      tag: 'One-to-one care',
      teaser:
        'Individual one-to-one care at home for people who need intensive care. Together with everyone involved, we shape the care around personal needs.',
    },
    haeuslichePflege: {
      label: 'Home care',
      tag: 'Under SGB XI',
      teaser:
        'Support with everyday life and personal care, so that independence and quality of life are preserved for as long as possible.',
    },
    behandlungspflege: {
      label: 'Medical treatment care',
      tag: 'Under SGB V',
      teaser:
        'Nursing measures prescribed by a doctor, provided at home – matched to individual needs and medical instructions.',
    },
  },

  serviceDetails: {
    behandlung: {
      title: 'Medical treatment care',
      text: 'Giving medication, injections, wound care and other medical services as prescribed by a doctor.',
    },
    koerper: {
      title: 'Personal care',
      text: 'Help with personal hygiene, dressing and undressing, mobility and daily care.',
    },
    betreuung: {
      title: 'Companionship & relief',
      text: 'Company, activation and individual support to make everyday life easier.',
    },
    haushalt: {
      title: 'Household help',
      text: 'Help with shopping, cooking, cleaning, laundry and other household tasks.',
    },
    aki: {
      title: 'Out-of-hospital intensive care',
      text: 'Individual one-to-one care in your own home – professional, safe and personal.',
    },
    beratung: {
      title: 'Personal advice',
      text: 'Individual first consultation and support on care, provision and possible benefits.',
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
    'Parts of Neukölln',
  ],
  areaMap: {
    label: 'Schematic map of the service area in east and south-east Berlin',
    neukoelln: 'Neukölln (parts)',
  },

  jobs: {
    pfkAmbulant: {
      title: 'Registered nurse (m/f/d)',
      area: 'Home care',
      description:
        'Carrying out and documenting nursing care, working closely with patients and their families.',
      requirements: ['Recognised nursing qualification', 'Driving licence, depending on the role'],
    },
    pfkIntensiv: {
      title: 'Registered nurse (m/f/d)',
      area: 'Out-of-hospital intensive care',
      description: 'Individual care for people with intensive care needs.',
      requirements: [
        'Recognised nursing qualification',
        'The AKI qualification required for the role, or a confirmed opportunity to obtain it',
      ],
    },
    pflegehilfe: {
      title: 'Nursing assistant (m/f/d)',
      area: 'Home care',
      description:
        'Support with agreed care and everyday tasks, in line with your qualification and instructions.',
      requirements: [],
    },
  },

  teamRoles: {
    gf: 'Managing director',
    pdl: 'Nursing service manager (PDL)',
    stvPdl: 'Deputy nursing service manager',
  },

  options: {
    requestService: {
      intensivpflege: 'Out-of-hospital intensive care',
      haeuslichePflege: 'Home care',
      behandlungspflege: 'Medical treatment care',
      allgemein: 'General enquiry',
    },
    applicationArea: {
      pfkAmbulant: 'Registered nurse – home care',
      pfkIntensiv: 'Registered nurse – out-of-hospital intensive care',
      pflegehilfe: 'Nursing assistant – home care',
      initiativ: 'Speculative application',
    },
  },

  ui: {
    skipLink: 'Skip to content',
    logoLabel: 'DELISON home care service – to the home page',
    logoSubline: 'Home care',
    logoSublineFooter: 'Pflegedienst GmbH',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    menu: 'Menu',
    close: 'Close',
    call: 'Call',
    callNumber: 'Call:',
    requestCare: 'Request care',
    apply: 'Apply now',
    learnMore: 'Learn more',
    about: 'about',
    step: 'Step',
    breadcrumb: 'Breadcrumb',
    language: 'Choose language',
    footerServices: 'Services',
    footerCompany: 'DELISON',
    footerContact: 'Contact',
    footerLegal: 'Legal',
    contact: {
      phone: 'Phone',
      fax: 'Fax',
      email: 'Email',
      address: 'Address',
      officeHours: 'Office hours',
      showMap: 'Show on map',
      mapNewTab: '(opens OpenStreetMap in a new tab)',
    },
    emergency:
      'This contact form is not for medical emergencies. In a life-threatening emergency, call 112.',
    otherServices: {
      eyebrow: 'More services',
      title: 'Also part of DELISON',
    },
    requestEyebrow: 'Enquiry',
    yourRequest: 'Your enquiry',
    examples: 'Examples',
    districtsLabel: 'Districts in the service area',
    servicesListLabel: 'Our services',
    jobProfilesLabel: 'Our job profiles',
  },

  forms: {
    common: {
      optional: '(optional)',
      required: 'Required fields are marked with *.',
      choose: 'Please choose',
      contact: 'Phone or email',
      privacyLinkPrefix: 'You can find information on data protection in our',
      privacyLink: 'privacy policy',
      sending: 'Sending …',
      errorSummary: 'Please check your details.',
      errorContactMissing: 'Please enter a phone number or email address.',
      errorContactInvalid: 'Please enter a valid phone number or email address.',
    },
    request: {
      title: 'Request care',
      intro: 'No obligation – we will get back to you personally.',
      requesterLegend: 'I am asking as',
      requesterPrivate: 'The person concerned or a relative',
      requesterPartner: 'Hospital or partner',
      name: 'Name',
      service: 'Service you are interested in',
      postalCode: 'Postcode',
      callbackTime: 'Best time to call back',
      callbackPlaceholder: 'e.g. in the morning',
      privacyNotice:
        'Please do not send medical documents or confidential health information through this form.',
      noCommitment: 'Sending this form does not yet mean that care has been agreed.',
      submit: 'Send enquiry',
      successTitle: 'Enquiry sent',
      success:
        'Thank you for your enquiry. We will get back to you personally. This does not yet mean that care has been agreed.',
      errorRequester: 'Please choose who you are asking as.',
      errorName: 'Please enter your name.',
      errorService: 'Please choose a service.',
      errorPostalCode: 'Please enter a five-digit postcode.',
      errorRateLimit:
        'You have sent several enquiries in a short time. Please try again later or give us a call.',
      errorSend:
        'Your enquiry could not be sent just now. Please try again later or contact us by phone.',
    },
    application: {
      title: 'Your short application',
      firstName: 'First name',
      lastName: 'Last name',
      area: 'Preferred area of work',
      qualification: 'Qualification',
      qualificationPlaceholder: 'e.g. registered nurse',
      startDate: 'Start date',
      startDatePlaceholder: 'e.g. from February',
      privacyNotice:
        'Please do not tell us about your health, religion or marital status – we do not need this information.',
      noDocuments: 'No cover letter or CV needed.',
      submit: 'Send application',
      successTitle: 'Application sent',
      success: 'Thank you for your application. We will get back to you using the contact details you gave.',
      errorFirstName: 'Please enter your first name.',
      errorLastName: 'Please enter your last name.',
      errorArea: 'Please choose an area of work.',
      errorRateLimit: 'You have sent several applications in a short time. Please try again later.',
      errorSend:
        'Your application could not be sent just now. Please try again later or give us a call.',
    },
  },

  notFound: {
    metaTitle: 'Page not found',
    eyebrow: 'Error 404',
    title: 'Sorry, this page does not exist',
    text: 'The address may have changed or there may be a typo. These links will help you find your way:',
    home: 'To the home page',
  },

  legal: {
    imprintTitle: 'Legal notice (Impressum)',
    privacyTitle: 'Privacy policy',
    imprintDescription: 'Legal notice of DELISON Pflegedienst GmbH, Berlin.',
    privacyDescription: 'Privacy policy of DELISON Pflegedienst GmbH, Berlin.',
    germanOnly:
      'This page is only available in German. The German version is legally binding. If you have any questions, we will be happy to explain it in person.',
  },

  pages: {
    home: {
      hero: {
        eyebrow: 'Home care in Berlin',
        title: 'Safely cared for. Personally supported.',
        text: 'DELISON stands for individual home care and out-of-hospital intensive care in Berlin. We want to support people where they feel most comfortable: in their own home. We combine professional expertise with respect, humanity and personal care.',
        badge: {
          title: 'Personal contacts',
          text: 'We discuss your needs with you individually.',
        },
      },
      services: {
        eyebrow: 'Our services',
        title: 'Care that is shaped around your needs',
        detailTitle: 'Our services in detail',
        detailText: 'Individual care and support – reliable, personal and close by.',
      },
      values: {
        eyebrow: 'What matters to us',
        title: 'Reliable, needs-based and humane',
        more: 'More about DELISON',
        text: 'Personal contacts, respectful treatment, transparent care planning and close cooperation with relatives, doctors and everyone else involved. Our aim is reliable care that meets your needs.',
        items: [
          {
            icon: 'user',
            title: 'Personal contacts',
            text: 'Fixed contact persons who know your situation.',
          },
          {
            icon: 'heart',
            title: 'Respectful treatment',
            text: 'Dignity, self-determination and your habits matter.',
          },
          {
            icon: 'clip',
            title: 'Transparent care planning',
            text: 'Clearly planned and agreed with you.',
          },
          {
            icon: 'users',
            title: 'Close cooperation',
            text: 'With relatives, doctors and everyone else involved.',
          },
        ],
      },
      steps: {
        eyebrow: 'How it works',
        title: 'Getting care in a few steps',
        items: [
          { title: 'Get in touch', text: 'By phone or using the enquiry form.' },
          { title: 'Discuss your needs', text: 'Together we work out what support you need.' },
          {
            title: 'Clarify the requirements',
            text: 'Prescription, care level (Pflegegrad) and cost coverage.',
          },
          { title: 'Start of care', text: 'Planned individually – when capacity is available.' },
        ],
        note: 'An enquiry is without obligation. Care is only agreed after a personal conversation and a check of the requirements.',
      },
      area: {
        eyebrow: 'Service area',
        title: 'Care near you',
        text: 'Our home care service area mainly covers Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg and selected neighbouring parts of Neukölln. We are happy to check personally whether we can provide care where you live.',
        cta: 'Check care at my address',
        caption: 'Schematic map · not a binding promise to cover the whole area',
      },
      career: {
        eyebrow: 'Careers',
        title: 'Shaping care together',
        text: 'Would you like to bring your expertise to a new care service? Get to know DELISON and discover your career opportunities.',
        note: 'Short application in a few minutes – no cover letter, no CV.',
      },
      contact: {
        eyebrow: 'Contact',
        title: 'We are here for you',
        text: 'Do you have questions about our services or would you like to request care? We will discuss the next steps with you personally.',
      },
    },

    intensivpflege: {
      meta: {
        title: 'Out-of-hospital intensive care Berlin | DELISON',
        description:
          'Individual one-to-one intensive care at home. Discuss care needs and a possible transfer from hospital with DELISON.',
      },
      hero: {
        eyebrow: 'Services · One-to-one care',
        title: 'Out-of-hospital intensive care in Berlin',
        cta: 'Request intensive care',
        ctaSecondary: 'Discuss a transfer',
        text: 'Needing intensive care changes the lives of those affected and their families. Our concept of individual one-to-one care aims to make needs-based care possible in familiar surroundings at home.',
      },
      facts: {
        title: 'At a glance',
        items: [
          'Individual one-to-one care in your own home',
          'Scope based on assessed needs and approved care',
          'Supported transfer from hospital or rehabilitation',
          'Requirements under § 37c SGB V; costs clarified with the health insurance fund (Krankenkasse)',
        ],
      },
      audience: {
        eyebrow: 'Who it is for',
        title: 'Who can receive this care?',
        text: 'People with a medically confirmed need for out-of-hospital intensive care, for example with invasive or non-invasive ventilation or complex airway management.',
        examples: ['Invasive ventilation', 'Non-invasive ventilation', 'Complex airway management'],
        note: 'Whether this care is suitable is checked individually.',
      },
      services: {
        eyebrow: 'Possible services',
        title: 'What the care can include',
        items: [
          'Monitoring of health status',
          'Ventilation management',
          'Tracheostomy tube management',
          'Secretion management',
          'Measures prescribed by a doctor',
          'Nursing support',
          'Structured emergency management',
        ],
        note: 'In each case according to prescription, qualification and the individual care plan.',
      },
      oneToOne: {
        eyebrow: 'Individual one-to-one care',
        title: 'Care in your own home',
        cardCaption: 'Individual care in your own home',
        paragraphs: [
          'Care takes place in your own home. The number of hours depends on the assessed needs and the approved care.',
          'Round-the-clock care is possible with the corresponding prescription, approval and staff capacity.',
        ],
      },
      transition: {
        eyebrow: 'Transfer',
        title: 'Transfer from hospital or rehabilitation',
        cta: 'Request a transfer',
        text: 'We want to prepare the move to care at home together with the discharge management team, treating doctors, relatives and other care providers.',
        steps: [
          {
            title: 'Clarify the requirements',
            text: 'Check the medical and legal basis together.',
          },
          {
            title: 'Arrange aids',
            text: 'Prepare the aids and equipment needed at home.',
          },
          { title: 'Plan staffing', text: 'Plan the staff for one-to-one care.' },
          { title: 'Agree the start', text: 'Set the start of care with everyone involved.' },
        ],
        partnerNote:
          'Are you a hospital, social services or discharge management team? Choose “Hospital or partner” in the enquiry form. We only exchange medical documents through an agreed secure channel.',
      },
      costs: {
        eyebrow: 'Costs',
        title: 'Costs and requirements',
        paragraphs: [
          'Out-of-hospital intensive care requires, in particular, the medical and legal conditions under § 37c SGB V to be met.',
          'Cost coverage and the exact scope must be clarified with the responsible health insurance fund (Krankenkasse). A binding commitment is only made after this check.',
        ],
      },
      request: {
        eyebrow: 'Enquiry',
        title: 'Request intensive care',
        text: 'Briefly tell us what you need – we will get back to you personally and discuss the next steps. Please do not send medical documents through the form.',
      },
    },

    haeuslichePflege: {
      meta: {
        title: 'Home care service Berlin | DELISON',
        description:
          'Home care under SGB XI in Berlin – Treptow-Köpenick, Marzahn-Hellersdorf and Lichtenberg: personal care, companionship and household help in your own home. Get personal advice now.',
      },
      hero: {
        eyebrow: 'Services · Under SGB XI',
        title: 'Home care in Berlin',
        cta: 'Request home care',
        ctaSecondary: 'Get personal advice',
        text: 'We want to help people in need of care to live their everyday lives at home as independently as possible. Care is based on personal needs, existing abilities and individual circumstances.',
      },
      facts: {
        title: 'At a glance',
        items: [
          'Support in your own home',
          'Services under SGB XI',
          'Depending on the care level (Pflegegrad), through long-term care insurance (Pflegeversicherung)',
          'We discuss any personal contribution before signing a contract',
        ],
      },
      services: {
        eyebrow: 'Services under SGB XI',
        title: 'Support that fits your everyday life',
        items: [
          {
            icon: 'care',
            title: 'Personal care',
            text: 'Help with personal hygiene, dressing and undressing, mobility and daily care.',
            points: ['Personal hygiene', 'Dressing and undressing', 'Mobility', 'Eating and drinking'],
          },
          {
            icon: 'users',
            title: 'Companionship & relief',
            text: 'Company, activation and individual support to make everyday life easier.',
            points: ['Care-related support', 'Company and activation', 'Relief in everyday life'],
          },
          {
            icon: 'home',
            title: 'Household help',
            text: 'Help with shopping, cooking, cleaning, laundry and other household tasks.',
            points: ['Shopping', 'Cooking', 'Cleaning', 'Laundry'],
          },
        ],
        note: 'We provide the services within the agreed scope. Together we discuss which support is right for you.',
      },
      financing: {
        eyebrow: 'Care level and funding',
        title: 'What does long-term care insurance cover?',
        paragraphs: [
          'Depending on the care level (Pflegegrad) and personal circumstances, benefits from long-term care insurance (Pflegeversicherung) can be used.',
          'Before signing a contract, we discuss your needs, possible benefits and any personal contribution that may apply.',
        ],
      },
      consultation: {
        title: 'Personal advice',
        text: 'Individual first consultation and support on care, provision and possible benefits.',
        cta: 'Request advice',
      },
      request: {
        title: 'Request home care',
        text: 'Briefly tell us what you need help with – we will get back to you personally and discuss the next steps. Please do not send medical documents through the form.',
      },
    },

    behandlungspflege: {
      meta: {
        title: 'Home nursing care Berlin | DELISON',
        description:
          'Medical treatment care at home as prescribed by a doctor: medication, injections, wound care and more. DELISON home care service in Berlin.',
      },
      hero: {
        eyebrow: 'Services · Under SGB V',
        title: 'Home nursing and medical treatment care',
        cta: 'Request treatment care',
        ctaSecondary: 'How it works',
        text: 'Medically necessary nursing care can be provided at home under certain conditions. We align treatment care with the doctor’s prescription and individual requirements.',
      },
      facts: {
        title: 'At a glance',
        items: [
          'Based on a doctor’s prescription',
          'Services under SGB V',
          'In your own home',
          'Approval by the health insurance fund (Krankenkasse) where required',
        ],
      },
      services: {
        eyebrow: 'Possible services under SGB V',
        title: 'What treatment care can include',
        intro:
          'Giving medication, injections, wound care and other medical services as prescribed by a doctor.',
        items: [
          'Giving medication',
          'Injections',
          'Blood sugar measurement',
          'Wound care and dressing changes',
          'Compression therapy',
          'Other prescribed measures',
        ],
        note: 'Within the professional and contractual requirements.',
      },
      process: {
        eyebrow: 'How it works',
        title: 'From prescription to care',
        steps: [
          {
            title: 'Doctor’s prescription',
            text: 'Your doctor prescribes home nursing care.',
          },
          {
            title: 'Clarify approval',
            text: 'Where required, approval from the health insurance fund (Krankenkasse) is obtained.',
          },
          {
            title: 'Care at home',
            text: 'We carry out the prescribed measures in your home.',
          },
        ],
      },
      costs: {
        eyebrow: 'Costs',
        title: 'Prescription and cost coverage',
        paragraphs: [
          'Care is arranged on the basis of the doctor’s prescription and the applicable legal requirements.',
          'Where required, approval from the health insurance fund (Krankenkasse) must be obtained.',
        ],
      },
      request: {
        title: 'Request treatment care',
        text: 'Have you received a prescription, or would you like to know whether home nursing care is an option for you? We will get back to you personally. Please do not send the prescription through the form.',
      },
    },

    ueberUns: {
      meta: {
        title: 'About us – Home care service in Berlin | DELISON',
        description:
          'DELISON Pflegedienst GmbH: home care and out-of-hospital intensive care in Berlin – with dignity, expertise and a personal touch. Get to know us.',
      },
      hero: {
        eyebrow: 'About us',
        title: 'DELISON – care with responsibility',
        cta: 'Get in touch',
        ctaSecondary: 'Careers at DELISON',
        text: 'DELISON Pflegedienst GmbH is a newly founded care company in Berlin. Our goal is to combine professional home care with personal closeness and responsible organisation. The individual needs of the people who entrust us with their care are at the centre of what we do.',
      },
      claim: {
        label: 'Our motto',
        title: 'Safely cared for. Personally supported.',
        line: 'Individual. Humane. Close.',
      },
      values: {
        eyebrow: 'Our values',
        title: 'What we stand for',
        items: [
          {
            icon: 'heart',
            title: 'Dignity and self-determination',
            text: 'We respect personal decisions and habits.',
          },
          {
            icon: 'award',
            title: 'Expertise',
            text: 'We value qualified staff, structured induction and continuous development.',
          },
          {
            icon: 'users',
            title: 'Cooperation',
            text: 'We encourage open exchange with patients, relatives and professional partners.',
          },
          {
            icon: 'clip',
            title: 'Responsibility',
            text: 'We plan care transparently and follow the applicable quality requirements.',
          },
        ],
      },
      band: {
        label: 'Our standard',
        items: [
          { icon: 'heart', label: 'With heart' },
          { icon: 'award', label: 'Expertise' },
          { icon: 'home', label: 'Care' },
        ],
        slogan: ['Professional care.', 'More quality of life. At home.'],
      },
      team: {
        eyebrow: 'Our team',
        title: 'Your contacts',
        text: 'Personal contacts are important to us. Get to know the people who carry responsibility at DELISON.',
      },
      area: {
        eyebrow: 'Service area',
        title: 'Here for you in east and south-east Berlin',
        text: 'Our home care service area mainly covers Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg and selected neighbouring parts of Neukölln. We are happy to check personally whether we can provide care where you live.',
        caption: 'Schematic map · not a binding promise to cover the whole area',
      },
      cta: {
        title: 'Get to know us',
        button: 'Get in touch',
        text: 'Do you have questions about our services or would you like to join the team? We look forward to talking to you.',
      },
    },

    kooperationspartner: {
      meta: {
        title: 'For hospitals & partners | DELISON Berlin',
        description:
          'Transfer to care at home: DELISON is a contact for hospitals, social services, discharge management, doctors and rehabilitation facilities in Berlin.',
      },
      hero: {
        eyebrow: 'Cooperation & transfer',
        title: 'For hospitals and partners',
        cta: 'Request a transfer',
        ctaSecondary: 'Discuss cooperation',
        text: 'A well-prepared transfer is essential for the move to care at home. DELISON would like to be a contact for hospitals, social services, discharge management, doctors, rehabilitation facilities and other care partners.',
      },
      facts: {
        title: 'At a glance',
        items: [
          'Contact for transfers and cooperation',
          'Coordination with the nursing service manager (PDL)',
          'Needs, capacity and start planned together',
          'Medical documents only through a secure channel',
        ],
      },
      partners: {
        eyebrow: 'Your contacts at DELISON',
        title: 'Who we are here for',
        items: [
          { icon: 'steth', label: 'Hospitals' },
          { icon: 'users', label: 'Social services' },
          { icon: 'clip', label: 'Discharge management' },
          { icon: 'plus', label: 'Doctors' },
          { icon: 'home', label: 'Rehabilitation facilities' },
          { icon: 'chat', label: 'Other care partners' },
        ],
      },
      process: {
        eyebrow: 'Transfer',
        title: 'How we coordinate the transfer',
        text: 'Together we agree on care needs, possible capacity, organisational requirements and the planned start.',
        steps: [
          {
            title: 'Request a transfer',
            text: 'Using the form or by phone – without medical documents.',
          },
          {
            title: 'Coordination with the PDL',
            text: 'Our nursing service manager discusses care needs and possible capacity.',
          },
          {
            title: 'Clarify the requirements',
            text: 'Prepare organisational requirements and the necessary aids together.',
          },
          {
            title: 'Plan the start',
            text: 'Set the planned start of care with everyone involved.',
          },
        ],
      },
      documents: {
        title: 'Secure exchange of documents',
        paragraphs: [
          'Medical documents are exchanged only through an agreed secure channel.',
          'Please do not send doctor’s letters, findings or care assessments through the enquiry form. We will agree on the right channel with you in the first conversation.',
        ],
      },
      services: {
        eyebrow: 'Services',
        title: 'What we can take on',
      },
      area: {
        eyebrow: 'Service area',
        title: 'Where we provide care',
        text: 'Our home care service area mainly covers Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg and selected neighbouring parts of Neukölln. Whether we can provide care where your patient lives is checked case by case.',
        caption: 'Schematic map · not a binding promise to cover the whole area',
      },
      request: {
        eyebrow: 'Transfer request',
        title: 'Request a transfer',
        text: 'Give us a contact person, a way to reach you and the service area – our nursing service manager will get in touch to coordinate. Please do not send patient data or medical documents through the form.',
      },
    },

    kontakt: {
      meta: {
        title: 'Contact & care enquiry | DELISON Berlin',
        description:
          'Contact DELISON home care service in Berlin: request care, ask about our services or start your career with us. We will discuss the next steps with you personally.',
      },
      hero: {
        eyebrow: 'Contact',
        title: 'We are here for you',
        text: 'Do you have questions about our services, would you like to request care or join DELISON professionally? Feel free to get in touch. We will discuss the next steps with you personally.',
      },
      quick: {
        title: 'Reach us directly',
      },
      routes: {
        eyebrow: 'Your concern',
        title: 'How can we help you?',
        items: [
          {
            icon: 'heart',
            title: 'Request care',
            text: 'For people affected and their relatives: together we clarify your needs and the next steps.',
            href: '#anfrage',
            cta: 'To the enquiry form',
          },
          {
            icon: 'steth',
            title: 'Hospitals & partners',
            text: 'For hospitals, social services and discharge management: coordinate a transfer to care at home.',
            href: '/kooperationspartner/',
            cta: 'To the partner page',
          },
          {
            icon: 'users',
            title: 'Application',
            text: 'For registered nurses and nursing assistants: get to know DELISON and apply quickly and easily.',
            href: '/karriere/',
            cta: 'To the careers page',
          },
        ],
      },
      form: {
        eyebrow: 'Care enquiry',
        title: 'Write to us',
        text: 'Fill in the short form – we will get back to you personally. A few details are enough for a first enquiry.',
        detailsTitle: 'Contact details',
      },
    },

    karriere: {
      meta: {
        title: 'Care jobs Berlin | Careers at DELISON',
        description:
          'Career opportunities in home care and out-of-hospital intensive care in Berlin. Get to know DELISON.',
      },
      hero: {
        eyebrow: 'Careers',
        title: 'Shaping care together',
        ctaSecondary: 'View job profiles',
        text: 'Are you looking for a career where professional skills and a humane approach count? At DELISON we want to build a team that takes responsibility and develops care together.',
      },
      facts: {
        title: 'Your application',
        items: [
          'Short application in a few minutes',
          'No cover letter or CV needed',
          'Home care and out-of-hospital intensive care',
          'We reply using the contact details you give',
        ],
      },
      profiles: {
        eyebrow: 'Our job profiles',
        title: 'Where you can contribute',
        openBadge: 'Open position',
        requirementsLabel: 'Requirements',
        cta: 'Apply for this profile',
      },
      benefits: {
        eyebrow: 'What we want to offer',
        title: 'A team where you feel at home',
        items: [
          {
            icon: 'clip',
            title: 'Structured induction',
            text: 'A planned start in your new role.',
          },
          {
            icon: 'user',
            title: 'Personal contacts',
            text: 'Fixed contact persons for your questions.',
          },
          {
            icon: 'check',
            title: 'Professional development',
            text: 'Room to develop professionally.',
          },
          {
            icon: 'heart',
            title: 'Respectful teamwork',
            text: 'An appreciative atmosphere in the team.',
          },
        ],
      },
      process: {
        eyebrow: 'How to apply',
        title: 'Three steps to DELISON',
        steps: [
          { title: 'Choose a job profile', text: 'Choose the area that suits you.' },
          {
            title: 'Send a short application',
            text: 'Just a few details – no cover letter or CV.',
          },
          {
            title: 'Hear back from us',
            text: 'We will reply using the contact details you gave.',
          },
        ],
      },
      form: {
        eyebrow: 'Short application',
        title: 'Apply now',
        text: 'You do not need a cover letter or a CV. A few details are enough – we will discuss everything else in person.',
        callUs: 'Prefer to talk? Call us:',
      },
    },
  },
}
