'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

import { type Locale, localeMeta, localePath, locales, splitLocale } from '@/i18n/config'

import { Icon } from './Icon'

/**
 * Language dropdown: flag emoji + language code. Each entry links to the SAME page in the
 * other language. Plain links (not JS navigation), so it also works without JavaScript and
 * search engines can follow them.
 */
export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname()
  const { path } = splitLocale(pathname)
  const [open, setOpen] = useState(false)
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const current = localeMeta[lang]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [open])

  return (
    <div className="lang-switch" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="lang-button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${current.nativeName}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="lang-flag" aria-hidden="true">
          {current.flag}
        </span>
        <span className="lang-code">{current.code}</span>
        <Icon name="chev" />
      </button>
      <ul id={listId} className="lang-list" hidden={!open} aria-label={label}>
        {locales.map((l) => {
          const meta = localeMeta[l]
          return (
            <li key={l}>
              <a
                href={localePath(l, path)}
                hrefLang={meta.hreflang}
                lang={meta.htmlLang}
                aria-current={l === lang ? 'true' : undefined}
              >
                <span className="lang-flag" aria-hidden="true">
                  {meta.flag}
                </span>
                <span className="lang-code">{meta.code}</span>
                <span className="lang-name">{meta.nativeName}</span>
                {l === lang && <Icon name="check" className="lang-check" />}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
