'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

import { company, requestHref } from '@/content/site'
import { type Locale, localePath, splitLocale } from '@/i18n/config'

import { Icon } from './Icon'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { Confirmed } from './Placeholder'

export type HeaderNavItem = {
  key: string
  label: string
  /** Unprefixed path, e.g. "/kontakt/" */
  href: string
  children?: { label: string; href: string }[]
}

export type HeaderLabels = {
  mainNav: string
  mobileNav: string
  menu: string
  close: string
  callNumber: string
  requestCare: string
  language: string
  logoLabel: string
  logoSubline: string
}

export function SiteHeader({
  lang,
  nav,
  labels,
}: {
  lang: Locale
  nav: HeaderNavItem[]
  labels: HeaderLabels
}) {
  const pathname = usePathname()
  const { path } = splitLocale(pathname)
  const [menuOpen, setMenuOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(false)
  const subId = useId()
  const menuId = useId()
  const subRef = useRef<HTMLLIElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  // Close menus on route change (adjust state during render – no effect needed)
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMenuOpen(false)
    setSubOpen(false)
  }

  // Escape closes; click outside closes the desktop submenu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (menuOpen) {
        setMenuOpen(false)
        menuBtnRef.current?.focus()
      }
      setSubOpen(false)
    }
    const onClick = (e: MouseEvent) => {
      if (subRef.current && !subRef.current.contains(e.target as Node)) setSubOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [menuOpen])

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const L = (href: string) => localePath(lang, href)
  const desktopNav = nav.filter((item) => item.href !== '/')
  const requestLink = L(requestHref(path))
  const isCurrent = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo lang={lang} label={labels.logoLabel} subline={labels.logoSubline} />

        <nav className="nav" aria-label={labels.mainNav}>
          <ul>
            {/* "Startseite" only in the mobile menu: on desktop the logo leads home, which leaves
                room for "Für Kliniken & Partner" in every language */}
            {desktopNav.map((item) =>
              item.children ? (
                <li key={item.key} ref={subRef} className="has-sub">
                  <button
                    type="button"
                    className="nav-link"
                    aria-expanded={subOpen}
                    aria-controls={subId}
                    onClick={() => setSubOpen((o) => !o)}
                    data-current={item.children.some((c) => isCurrent(c.href)) || undefined}
                  >
                    {item.label}
                    <Icon name="chev" />
                  </button>
                  <ul id={subId} className="submenu" hidden={!subOpen}>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={L(child.href)}
                          aria-current={isCurrent(child.href) ? 'page' : undefined}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.key}>
                  <Link
                    className="nav-link"
                    href={L(item.href)}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header-cta">
          <LanguageSwitcher lang={lang} label={labels.language} />
          <span className="header-phone-slot">
            <Confirmed value={company.phone} label="Telefon">
              <a className="header-phone" href={`tel:${company.phoneHref}`}>
                <Icon name="phone" />
                {company.phone}
              </a>
            </Confirmed>
          </span>
          {company.phoneHref && (
            <a
              className="icon-btn"
              href={`tel:${company.phoneHref}`}
              aria-label={`${labels.callNumber} ${company.phone}`}
            >
              <Icon name="phone" />
            </a>
          )}
          <Link className="btn btn-primary header-request" href={requestLink}>
            {labels.requestCare}
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? labels.close : labels.menu}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
            <span className="menu-btn-text">{menuOpen ? labels.close : labels.menu}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id={menuId} className="mobile-menu" hidden={!menuOpen}>
        <nav aria-label={labels.mobileNav} className="container">
          <ul>
            {nav.map((item) =>
              item.children ? (
                <li key={item.key}>
                  <span className="mobile-group">{item.label}</span>
                  <ul>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={L(child.href)}
                          aria-current={isCurrent(child.href) ? 'page' : undefined}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.key}>
                  <Link
                    href={L(item.href)}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mobile-menu-actions">
            <Link className="btn btn-primary" href={requestLink} onClick={() => setMenuOpen(false)}>
              {labels.requestCare}
            </Link>
            {company.phoneHref && (
              <a className="btn btn-secondary" href={`tel:${company.phoneHref}`}>
                <Icon name="phone" />
                {company.phone}
              </a>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
