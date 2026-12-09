import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, isLocale } from '@/i18n/config'

/**
 * Runs before every page request:
 *
 * 1. STAGING password (Netlify): active only when STAGING_PASSWORD is set AND the site is not
 *    the live site. Username "delison" (or STAGING_USER). The live site never asks.
 *
 * 2. LANGUAGE routing: German is the default and has no prefix in the address
 *    ("/kontakt/"); internally it is served from the [lang]=de pages. "/de/…" redirects to the
 *    unprefixed address so every page has exactly one URL. "/en/…", "/tr/…" etc. pass through.
 */
export function proxy(request: NextRequest) {
  const denied = checkStagingPassword(request)
  if (denied) return denied

  const { pathname } = request.nextUrl
  const prefix = pathname.match(/^\/([a-z]{2})(?=\/|$)/)?.[1]

  // "/de/kontakt/" → "/kontakt/" (German lives at the root)
  if (prefix === defaultLocale) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(3) || '/'
    return NextResponse.redirect(url, 308)
  }

  // Other languages: served as they are
  if (prefix && isLocale(prefix)) return NextResponse.next()

  // Everything else is German: serve "/kontakt/" from "/de/kontakt/" without changing the address
  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname}`
  return NextResponse.rewrite(url)
}

function checkStagingPassword(request: NextRequest): NextResponse | null {
  const password = process.env.STAGING_PASSWORD
  if (!password || process.env.NEXT_PUBLIC_SITE_ENV === 'production') return null

  const user = process.env.STAGING_USER || 'delison'
  const header = request.headers.get('authorization') || ''
  if (header.startsWith('Basic ')) {
    try {
      const [u, ...rest] = atob(header.slice(6)).split(':')
      if (safeEqual(u, user) && safeEqual(rest.join(':'), password)) return null
    } catch {
      // malformed header – fall through to 401
    }
  }

  return new NextResponse('Zugang nur für Berechtigte (Testumgebung).', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="DELISON Testumgebung", charset="UTF-8"',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}

/** Constant-time string comparison (no early exit on the first differing character). */
function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0)
  }
  return diff === 0
}

export const config = {
  // Pages only – not build assets, images, icons, robots.txt or the sitemap
  matcher: [
    '/((?!_next/|brand/|team/|photos/|icon\\.png|apple-icon\\.png|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)',
  ],
}
