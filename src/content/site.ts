/**
 * Central company data. All content lives in code (no CMS in this version).
 *
 * Source of the filled-in contact data: DELISON's own flier ("flier and logo.pdf", 2026-12-05).
 * Office hours and fax are not on the flier and stay empty.
 *
 * RULE (brief, section 08/12): never invent data. A value stays `null` until DELISON
 * has confirmed it in writing. `null` values are not rendered on the live site;
 * on staging/dev they show as a yellow placeholder so nothing is forgotten.
 */

export const isProduction = process.env.NEXT_PUBLIC_SITE_ENV === 'production'
export const siteUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
)

export const company = {
  name: 'DELISON Pflegedienst GmbH',
  shortName: 'DELISON',
  claim: 'Sicher versorgt. Persönlich begleitet.',
  address: {
    street: 'Wagner-Régeny-Straße 14' as string | null,
    postalCode: '12489' as string | null,
    city: 'Berlin',
  },
  /** Display format, e.g. "030 123 45 67" */
  phone: '030 710740880' as string | null,
  /** E.164 for tel: links, e.g. "+49301234567" */
  phoneHref: '+4930710740880' as string | null,
  fax: null as string | null,
  email: 'info@delison-pflegedienst.de' as string | null,
  officeHours: null as { days: string; hours: string }[] | null,
  legal: {
    /** Vertretungsberechtigte Geschäftsführung (full names) – required for the Impressum */
    managingDirectors: 'Eldin Delic' as string | null,
    /** e.g. "Amtsgericht …" – take it from the register extract, do not guess */
    registerCourt: 'Amtsgericht Charlottenburg (Berlin)' as string | null,
    registerNumber: 'HRB 292610 B',
    /** Only if one has been issued */
    vatId: null as string | null,
    /** Person responsible for editorial content (§ 18 Abs. 2 MStV), if applicable */
    contentResponsible: null as string | null,
  },
}

/**
 * Settings the privacy policy depends on. They must describe the REAL setup (brief section 10:
 * "Datenschutzerklärung passend zur tatsächlichen Technik"). Fill in before launch.
 */
export const privacy = {
  lastUpdated: '10. Dezember 2026',
  /** Hosting company and location (live site: Render, region frankfurt – see render.yaml) */
  hostingProvider: 'Render Services, Inc. (USA), Serverstandort Frankfurt am Main, Deutschland' as
    string | null,
  /** How long the host keeps the app's logs. Render Hobby workspace: 7 days (Pro: 14, Scale: 30).
   * Change this if the Render workspace plan changes. */
  serverLogRetention: '7 Tagen' as string | null,
  /** Mail service that delivers form submissions, e.g. "mailbox.org (Heinlein Hosting GmbH), Berlin" */
  mailProvider: 'Google Workspace (Google Ireland Limited, Dublin, Irland)' as string | null,
  /** How long care requests are kept in the DELISON inbox, e.g. "sechs Monate nach Abschluss der Anfrage" */
  requestRetention: 'drei Monaten' as string | null,
  /** How long applications are kept after a decision, e.g. "sechs Monate nach Abschluss des Verfahrens" */
  applicationRetention: 'sechs Monaten' as string | null,
  /** Data protection officer – likely required for a care service (health data as core activity, Art. 37 DSGVO) */
  // Name is optional: Art. 37(7) DSGVO only requires publishing the contact details
  dataProtectionOfficer: { name: null, email: 'delisonpflege@gmail.com' } as {
    name: string | null
    email: string
  } | null,
}

/** Everything that must be confirmed before the legal pages may go live. */
export function missingLegalItems(): { page: 'impressum' | 'datenschutz'; label: string }[] {
  const missing: { page: 'impressum' | 'datenschutz'; label: string }[] = []
  const need = (ok: unknown, page: 'impressum' | 'datenschutz', label: string) => {
    if (!ok) missing.push({ page, label })
  }
  need(company.address.street && company.address.postalCode, 'impressum', 'Geschäftsanschrift')
  need(
    company.legal.managingDirectors,
    'impressum',
    'Vertretungsberechtigte Geschäftsführung (Namen)',
  )
  need(company.legal.registerCourt, 'impressum', 'Registergericht')
  need(company.phone || company.email, 'impressum', 'Telefon oder E-Mail')
  need(privacy.hostingProvider, 'datenschutz', 'Hosting-Anbieter und Serverstandort')
  need(privacy.serverLogRetention, 'datenschutz', 'Speicherdauer der Server-Logfiles')
  need(privacy.mailProvider, 'datenschutz', 'E-Mail-Dienst für die Formular-Zustellung')
  need(privacy.requestRetention, 'datenschutz', 'Speicherdauer von Versorgungsanfragen')
  need(privacy.applicationRetention, 'datenschutz', 'Speicherdauer von Bewerbungen')
  need(privacy.dataProtectionOfficer, 'datenschutz', 'Datenschutzbeauftragte/r (Name, E-Mail)')
  return missing
}

/**
 * Berlin districts (Bezirke) DELISON serves – used for Google's structured data (local SEO).
 * The visible texts and the map are in src/i18n and src/components/AreaIllustration.tsx;
 * change all three together. Neukölln: only parts of it.
 */
export const serviceDistricts = [
  'Treptow-Köpenick',
  'Marzahn-Hellersdorf',
  'Lichtenberg',
  'Neukölln',
]

export type NavItem = { label: string; href: string; description?: string }

/*
 * STRUCTURE ONLY below: links, icons, ids and switches. All visible TEXT lives in the language
 * dictionaries (src/i18n/<lang>/), keyed by the `key` fields here.
 */

export type ServiceKey = 'intensivpflege' | 'haeuslichePflege' | 'behandlungspflege'

/** The three service pages */
/**
 * `photo`: interim stock photos (Unsplash License, sources in Impressum → Bildnachweise and
 * PHOTO-CREDITS.md). Replace with DELISON's own photos when available.
 */
export const services: { key: ServiceKey; href: string; icon: IconName; photo: string }[] = [
  {
    key: 'intensivpflege',
    href: '/intensivpflege/',
    icon: 'lungs',
    photo: '/photos/intensivpflege.jpg',
  },
  {
    key: 'haeuslichePflege',
    href: '/haeusliche-pflege/',
    icon: 'home',
    photo: '/photos/haeusliche-pflege.jpg',
  },
  {
    key: 'behandlungspflege',
    href: '/behandlungspflege/',
    icon: 'steth',
    photo: '/photos/behandlungspflege.jpg',
  },
]

/**
 * The six services as DELISON presents them on its flier. Each links to the service page it
 * belongs to; "Persönliche Beratung" leads to the request form. Order as on the flier.
 */
export const serviceDetails: {
  key: 'behandlung' | 'koerper' | 'betreuung' | 'haushalt' | 'aki' | 'beratung'
  icon: IconName
  href: string
}[] = [
  { key: 'behandlung', icon: 'plus', href: '/behandlungspflege/' },
  { key: 'koerper', icon: 'care', href: '/haeusliche-pflege/' },
  { key: 'betreuung', icon: 'users', href: '/haeusliche-pflege/' },
  { key: 'haushalt', icon: 'home', href: '/haeusliche-pflege/' },
  { key: 'aki', icon: 'lungs', href: '/intensivpflege/' },
  { key: 'beratung', icon: 'chat', href: '/kontakt/#anfrage' },
]

export type NavKey = 'home' | 'services' | 'partners' | 'about' | 'career' | 'contact'
export const mainNav: { key: NavKey; href: string; hasServices?: boolean }[] = [
  { key: 'home', href: '/' },
  { key: 'services', href: '/intensivpflege/', hasServices: true },
  // Clinic partnerships matter most to DELISON (update request 2026-12-12): in the main menu
  { key: 'partners', href: '/kooperationspartner/' },
  { key: 'about', href: '/ueber-uns/' },
  { key: 'career', href: '/karriere/' },
  { key: 'contact', href: '/kontakt/' },
]

/** Pages listed in the sitemap and offered in every language */
export const indexablePaths = [
  '/',
  '/intensivpflege/',
  '/haeusliche-pflege/',
  '/behandlungspflege/',
  '/ueber-uns/',
  '/kooperationspartner/',
  '/karriere/',
  '/kontakt/',
]

/**
 * Team (brief section 06): Geschäftsführung, Pflegedienstleitung, stellv. Pflegedienstleitung.
 * Only approved names, functions and qualifications – no invented years of experience,
 * references or certificates. A member is shown on the live site only when `published: true`
 * and `name` is set. Photos (optional): put them in /public/team/ and set `photo`, only with
 * documented consent. The role title comes from the dictionary (teamRoles).
 */
export const team: {
  role: 'gf' | 'pdl' | 'stvPdl'
  name: string | null
  qualification: string | null
  photo: string | null
  published: boolean
}[] = [
  { role: 'gf', name: null, qualification: null, photo: null, published: false },
  { role: 'pdl', name: null, qualification: null, photo: null, published: false },
  { role: 'stvPdl', name: null, qualification: null, photo: null, published: false },
]

/** Form values (sent to the server) and their dictionary keys */
export const applicationAreaOptions = [
  { value: 'pfk-ambulant', key: 'pfkAmbulant' },
  { value: 'pfk-intensiv', key: 'pfkIntensiv' },
  { value: 'pflegehilfe', key: 'pflegehilfe' },
  { value: 'initiativ', key: 'initiativ' },
] as const
export type ApplicationArea = (typeof applicationAreaOptions)[number]['value']

/**
 * Job profiles (brief section 07). These are PROFILES, not vacancies.
 *
 * To publish a real vacancy (brief: "einzeln aktivierbar, bearbeitbar und deaktivierbar"):
 * set `open: true` AND `datePosted` – only for positions DELISON has confirmed as open.
 * Only then does the page show "Offene Stelle" and emit JobPosting markup for Google.
 * Conditions (pay, hours, holidays …) only after DELISON has approved them – add them to
 * `conditions` as German text; they are shown in every language as written.
 */
export const jobProfiles: {
  id: ApplicationArea
  key: 'pfkAmbulant' | 'pfkIntensiv' | 'pflegehilfe'
  conditions: string[]
  open: boolean
  datePosted: string | null
  employmentType: ('FULL_TIME' | 'PART_TIME')[]
}[] = [
  {
    id: 'pfk-ambulant',
    key: 'pfkAmbulant',
    conditions: [],
    open: false,
    datePosted: null,
    employmentType: [],
  },
  {
    id: 'pfk-intensiv',
    key: 'pfkIntensiv',
    conditions: [],
    open: false,
    datePosted: null,
    employmentType: [],
  },
  {
    id: 'pflegehilfe',
    key: 'pflegehilfe',
    conditions: [],
    open: false,
    datePosted: null,
    employmentType: [],
  },
]

export const requestServiceOptions = [
  { value: 'intensivpflege', key: 'intensivpflege' },
  { value: 'haeusliche-pflege', key: 'haeuslichePflege' },
  { value: 'behandlungspflege', key: 'behandlungspflege' },
  { value: 'allgemein', key: 'allgemein' },
] as const
export type ServiceValue = (typeof requestServiceOptions)[number]['value']

export type IconName =
  | 'arrow'
  | 'chev'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'home'
  | 'lungs'
  | 'steth'
  | 'user'
  | 'heart'
  | 'clip'
  | 'users'
  | 'shield'
  | 'alert'
  | 'image'
  | 'menu'
  | 'close'
  | 'check'
  | 'plus'
  | 'care'
  | 'chat'
  | 'award'

/** Pages that carry their own request form at `#anfrage` (preset to their service). */
const pagesWithOwnForm = new Set([
  '/kontakt/',
  '/intensivpflege/',
  '/haeusliche-pflege/',
  '/behandlungspflege/',
  '/kooperationspartner/',
])

/**
 * Where "Versorgung anfragen" should lead from the given page.
 * `path` is the page path WITHOUT language prefix; the result is unprefixed too –
 * wrap it in localePath() for links.
 */
export function requestHref(path: string): string {
  if (path === '/') return '#kontakt'
  if (pagesWithOwnForm.has(path)) return '#anfrage'
  return '/kontakt/#anfrage'
}
