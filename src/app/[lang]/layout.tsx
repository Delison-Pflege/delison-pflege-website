import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'

import { MobileActionBar } from '@/components/MobileActionBar'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader, type HeaderNavItem } from '@/components/SiteHeader'
import { isProduction, mainNav, services, siteUrl } from '@/content/site'
import { localeMeta, locales } from '@/i18n/config'
import { type LangParams, resolve } from '@/i18n/server'

import '../styles.css'

// next/font downloads Inter at build time and serves it from our own domain:
// no request to Google from the visitor's browser (GDPR, brief section 10).
// latin-ext: Turkish, Romanian, Croatian, Bosnian · cyrillic: Serbian
const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

/** Every language is pre-rendered; unknown language segments are 404. */
export const dynamicParams = false
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { t } = await resolve(params)
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.siteTitle, template: '%s | DELISON' },
    description: t.meta.siteDescription,
    // Staging must never be indexed (brief section 10)
    robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
    formatDetection: { telephone: false },
  }
}

export const viewport: Viewport = {
  themeColor: '#1b2f5b',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
  params,
}: LangParams & { children: React.ReactNode }) {
  const { lang, t } = await resolve(params)

  const nav: HeaderNavItem[] = mainNav.map((item) => ({
    key: item.key,
    label: t.nav[item.key],
    href: item.href,
    children: item.hasServices
      ? services.map((s) => ({ label: t.services[s.key].label, href: s.href }))
      : undefined,
  }))

  return (
    <html lang={localeMeta[lang].htmlLang} className={inter.variable}>
      <body>
        <a className="skip-link" href="#inhalt">
          {t.ui.skipLink}
        </a>
        <SiteHeader
          lang={lang}
          nav={nav}
          labels={{
            mainNav: t.ui.mainNav,
            mobileNav: t.ui.mobileNav,
            menu: t.ui.menu,
            close: t.ui.close,
            callNumber: t.ui.callNumber,
            requestCare: t.ui.requestCare,
            language: t.ui.language,
            logoLabel: t.ui.logoLabel,
            logoSubline: t.ui.logoSubline,
          }}
        />
        <main id="inhalt" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter lang={lang} t={t} />
        <MobileActionBar
          lang={lang}
          labels={{ call: t.ui.call, requestCare: t.ui.requestCare, apply: t.ui.apply }}
        />
      </body>
    </html>
  )
}
