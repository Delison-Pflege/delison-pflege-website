import 'server-only'

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { isLocale, type Locale, localeMeta, localePath, locales } from './config'
import { type Dictionary, getDictionary } from './dictionaries'

export type LangParams = { params: Promise<{ lang: string }> }

/** Validates the [lang] segment and returns the language plus its dictionary. */
export async function resolve(
  params: LangParams['params'],
): Promise<{ lang: Locale; t: Dictionary }> {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return { lang, t: getDictionary(lang) }
}

/**
 * Page metadata with language alternates for search engines:
 * canonical = this language's address; hreflang links to every language; x-default = German.
 */
export function pageMetadata(
  lang: Locale,
  path: string,
  {
    title,
    description,
    absoluteTitle = true,
    noindex = false,
  }: {
    title: string
    description?: string
    absoluteTitle?: boolean
    noindex?: boolean
  },
): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [localeMeta[l].hreflang, localePath(l, path)]),
  )
  languages['x-default'] = path
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: localePath(lang, path), languages },
    openGraph: { locale: localeMeta[lang].ogLocale },
    ...(noindex && { robots: { index: false, follow: true } }),
  }
}
