'use server'

import { headers } from 'next/headers'

import { applicationAreaOptions } from '@/content/site'
import { defaultLocale, isLocale, localeMeta } from '@/i18n/config'
import { de, getDictionary } from '@/i18n/dictionaries'
import { sendNotification } from '@/lib/mail'
import { rateLimit } from '@/lib/rate-limit'

export type ApplicationField =
  'firstName' | 'lastName' | 'contact' | 'area' | 'qualification' | 'startDate'

export type ApplicationState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  errors?: Partial<Record<ApplicationField, string>>
  values?: Partial<Record<ApplicationField, string>>
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s()/-]{6,20}$/

const str = (fd: FormData, key: string, max: number) =>
  String(fd.get(key) ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, max)

/**
 * Short application (brief section 07). Fields: first/last name, phone or e-mail, desired area;
 * optional qualification and start date. No CV, no cover letter, no health/religion/family data.
 * Nothing is stored – the application is e-mailed to DELISON only (always in German).
 */
export async function submitApplication(
  _prev: ApplicationState,
  fd: FormData,
): Promise<ApplicationState> {
  const rawLang = str(fd, 'lang', 5)
  const lang = isLocale(rawLang) ? rawLang : defaultLocale
  const m = { ...getDictionary(lang).forms.common, ...getDictionary(lang).forms.application }

  const values = {
    firstName: str(fd, 'firstName', 60),
    lastName: str(fd, 'lastName', 60),
    contact: str(fd, 'contact', 120),
    area: str(fd, 'area', 30),
    qualification: str(fd, 'qualification', 120),
    startDate: str(fd, 'startDate', 40),
  }

  // Honeypot – bots get a fake success
  if (str(fd, 'website', 200)) return { status: 'success' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  if (!rateLimit(`apply:${ip}`)) {
    return { status: 'error', message: m.errorRateLimit, values }
  }

  const errors: ApplicationState['errors'] = {}
  if (values.firstName.length < 2) errors.firstName = m.errorFirstName
  if (values.lastName.length < 2) errors.lastName = m.errorLastName
  if (!values.contact) errors.contact = m.errorContactMissing
  else if (!EMAIL.test(values.contact) && !PHONE.test(values.contact))
    errors.contact = m.errorContactInvalid
  const area = applicationAreaOptions.find((o) => o.value === values.area)
  if (!area) errors.area = m.errorArea

  if (Object.keys(errors).length) {
    return { status: 'error', message: m.errorSummary, errors, values }
  }

  const areaLabel = de.options.applicationArea[area!.key]
  const text = [
    'Neue Kurzbewerbung über die Website',
    '',
    `Name:              ${values.firstName} ${values.lastName}`,
    `Kontakt:           ${values.contact}`,
    `Tätigkeitsbereich: ${areaLabel}`,
    `Qualifikation:     ${values.qualification || '–'}`,
    `Eintrittstermin:   ${values.startDate || '–'}`,
    `Sprache:           ${localeMeta[lang].germanName}`,
    '',
    'Hinweis: Diese Bewerbung wurde nicht auf der Website gespeichert.',
  ].join('\n')

  const langTag = lang === defaultLocale ? '' : ` [${localeMeta[lang].code}]`
  const result = await sendNotification(
    `Kurzbewerbung: ${areaLabel}${langTag}`,
    text,
    EMAIL.test(values.contact) ? values.contact : undefined,
    'application',
  )

  if (!result.ok) {
    return { status: 'error', message: m.errorSend, values }
  }
  return { status: 'success' }
}
