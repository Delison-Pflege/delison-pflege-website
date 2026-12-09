'use server'

import { headers } from 'next/headers'

import { requestServiceOptions } from '@/content/site'
import { defaultLocale, isLocale, localeMeta } from '@/i18n/config'
import { de, getDictionary } from '@/i18n/dictionaries'
import { sendNotification } from '@/lib/mail'
import { rateLimit } from '@/lib/rate-limit'

export type Field = 'requester' | 'name' | 'contact' | 'service' | 'postalCode' | 'callbackTime'

export type CareRequestState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  errors?: Partial<Record<Field, string>>
  values?: Partial<Record<Field, string>>
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s()/-]{6,20}$/
const PLZ = /^\d{5}$/

const str = (fd: FormData, key: string, max: number) =>
  String(fd.get(key) ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, max)

/**
 * Care request. Messages to the visitor come in their language; the e-mail to DELISON is
 * always German and names the visitor's language.
 */
export async function submitCareRequest(
  _prev: CareRequestState,
  fd: FormData,
): Promise<CareRequestState> {
  const rawLang = str(fd, 'lang', 5)
  const lang = isLocale(rawLang) ? rawLang : defaultLocale
  const m = { ...getDictionary(lang).forms.common, ...getDictionary(lang).forms.request }

  const values = {
    requester: str(fd, 'requester', 20),
    name: str(fd, 'name', 100),
    contact: str(fd, 'contact', 120),
    service: str(fd, 'service', 40),
    postalCode: str(fd, 'postalCode', 5),
    callbackTime: str(fd, 'callbackTime', 60),
  }

  // Spam protection without third-party CAPTCHA: honeypot + rate limit.
  // Bots get a fake success so they learn nothing.
  if (str(fd, 'website', 200)) return { status: 'success' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  if (!rateLimit(`care:${ip}`)) {
    return { status: 'error', message: m.errorRateLimit, values }
  }

  const errors: CareRequestState['errors'] = {}
  if (!['privat', 'partner'].includes(values.requester)) errors.requester = m.errorRequester
  if (values.name.length < 2) errors.name = m.errorName
  if (!values.contact) errors.contact = m.errorContactMissing
  else if (!EMAIL.test(values.contact) && !PHONE.test(values.contact))
    errors.contact = m.errorContactInvalid
  const service = requestServiceOptions.find((o) => o.value === values.service)
  if (!service) errors.service = m.errorService
  if (values.postalCode && !PLZ.test(values.postalCode)) errors.postalCode = m.errorPostalCode

  if (Object.keys(errors).length) {
    return { status: 'error', message: m.errorSummary, errors, values }
  }

  // E-mail to DELISON: always German
  const serviceLabel = de.options.requestService[service!.key]
  const isEmail = EMAIL.test(values.contact)
  const text = [
    'Neue Versorgungsanfrage über die Website',
    '',
    `Anfrage von:      ${values.requester === 'partner' ? 'Klinik / Kooperationspartner' : 'Betroffene Person / Angehörige'}`,
    `Name:             ${values.name}`,
    `Kontakt:          ${values.contact}`,
    `Leistungsbereich: ${serviceLabel}`,
    `Postleitzahl:     ${values.postalCode || '–'}`,
    `Rückrufzeit:      ${values.callbackTime || '–'}`,
    `Sprache:          ${localeMeta[lang].germanName}${lang === defaultLocale ? '' : ' – bitte möglichst in dieser Sprache antworten'}`,
    '',
    'Hinweis: Diese Anfrage wurde nicht auf der Website gespeichert.',
  ].join('\n')

  const langTag = lang === defaultLocale ? '' : ` [${localeMeta[lang].code}]`
  const result = await sendNotification(
    values.requester === 'partner'
      ? `Überleitungsanfrage (Klinik/Partner): ${serviceLabel}${langTag}`
      : `Versorgungsanfrage: ${serviceLabel}${langTag}`,
    text,
    isEmail ? values.contact : undefined,
  )

  if (!result.ok) {
    return { status: 'error', message: m.errorSend, values }
  }

  return { status: 'success' }
}
