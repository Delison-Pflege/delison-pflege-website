import { applicationAreaOptions, requestServiceOptions } from '@/content/site'

import type { Dictionary } from './dictionaries'

/** Plain text bundles handed to the (client) forms – only what each form needs. */

export function requestFormTexts(t: Dictionary) {
  return {
    ...t.forms.common,
    ...t.forms.request,
    services: requestServiceOptions.map((o) => ({
      value: o.value,
      label: t.options.requestService[o.key],
    })),
  }
}
export type RequestFormTexts = ReturnType<typeof requestFormTexts>

export function applicationFormTexts(t: Dictionary) {
  return {
    ...t.forms.common,
    ...t.forms.application,
    areas: applicationAreaOptions.map((o) => ({
      value: o.value,
      label: t.options.applicationArea[o.key],
    })),
  }
}
export type ApplicationFormTexts = ReturnType<typeof applicationFormTexts>
