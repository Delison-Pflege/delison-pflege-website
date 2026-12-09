import 'server-only'

import { type Locale } from './config'
import { behandlungspflege } from './de/behandlungspflege'
import { common } from './de/common'
import { haeuslichePflege } from './de/haeusliche-pflege'
import { home } from './de/home'
import { intensivpflege } from './de/intensivpflege'
import { karriere } from './de/karriere'
import { kontakt } from './de/kontakt'
import { kooperationspartner } from './de/kooperationspartner'
import { ueberUns } from './de/ueber-uns'
import { bs } from './bs'
import { en } from './en'
import { hr } from './hr'
import { ro } from './ro'
import { sr } from './sr'
import { tr } from './tr'

/** German = reference. Every other language file must have exactly this shape. */
export const de = {
  ...common,
  pages: {
    home,
    intensivpflege,
    haeuslichePflege,
    behandlungspflege,
    ueberUns,
    kooperationspartner,
    kontakt,
    karriere,
  },
}

export type Dictionary = typeof de

const dictionaries: Record<Locale, Dictionary> = {
  de,
  en,
  tr,
  bs,
  hr,
  sr,
  ro,
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
