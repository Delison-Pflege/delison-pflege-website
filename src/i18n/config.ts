/**
 * Languages of the website. German is the default and lives at the root ("/kontakt/");
 * every other language has a prefix ("/en/kontakt/"). Page slugs stay German in all languages.
 *
 * Each language uses its official form: Serbian in Cyrillic, all others in Latin script.
 */
export const locales = ['de', 'en', 'tr', 'bs', 'hr', 'sr', 'ro'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'de'

export const localeMeta: Record<
  Locale,
  {
    /** Shown in the dropdown next to the flag */
    code: string
    flag: string
    /** Language name in its own language */
    nativeName: string
    /** Language name in German – used in the e-mails to DELISON */
    germanName: string
    /** <html lang> (BCP 47) */
    htmlLang: string
    /** hreflang value for search engines */
    hreflang: string
    /** OpenGraph locale */
    ogLocale: string
  }
> = {
  de: {
    code: 'DE',
    flag: '🇩🇪',
    nativeName: 'Deutsch',
    germanName: 'Deutsch',
    htmlLang: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
  },
  en: {
    code: 'EN',
    flag: '🇬🇧',
    nativeName: 'English',
    germanName: 'Englisch',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_GB',
  },
  tr: {
    code: 'TR',
    flag: '🇹🇷',
    nativeName: 'Türkçe',
    germanName: 'Türkisch',
    htmlLang: 'tr',
    hreflang: 'tr',
    ogLocale: 'tr_TR',
  },
  bs: {
    code: 'BS',
    flag: '🇧🇦',
    nativeName: 'Bosanski',
    germanName: 'Bosnisch',
    htmlLang: 'bs',
    hreflang: 'bs',
    ogLocale: 'bs_BA',
  },
  hr: {
    code: 'HR',
    flag: '🇭🇷',
    nativeName: 'Hrvatski',
    germanName: 'Kroatisch',
    htmlLang: 'hr',
    hreflang: 'hr',
    ogLocale: 'hr_HR',
  },
  sr: {
    code: 'SR',
    flag: '🇷🇸',
    nativeName: 'Српски',
    germanName: 'Serbisch',
    htmlLang: 'sr-Cyrl',
    hreflang: 'sr',
    ogLocale: 'sr_RS',
  },
  ro: {
    code: 'RO',
    flag: '🇷🇴',
    nativeName: 'Română',
    germanName: 'Rumänisch',
    htmlLang: 'ro',
    hreflang: 'ro',
    ogLocale: 'ro_RO',
  },
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value)
}

/** "/kontakt/" + "en" → "/en/kontakt/"; German stays unprefixed. Keeps #hash and ?query. */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith('/')) return path // "#anfrage", "tel:", "mailto:" …
  if (locale === defaultLocale) return path
  return `/${locale}${path}`
}

/** "/en/kontakt/" → { locale: "en", path: "/kontakt/" }; also strips an internal "/de" prefix. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const match = pathname.match(/^\/([a-z]{2})(\/.*|$)/)
  if (match && isLocale(match[1])) {
    return { locale: match[1], path: match[2] || '/' }
  }
  return { locale: defaultLocale, path: pathname || '/' }
}
