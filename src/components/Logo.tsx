import Image from 'next/image'
import Link from 'next/link'

import { type Locale, localePath } from '@/i18n/config'

import markWhite from '../../public/brand/delison-mark-white.png'
import mark from '../../public/brand/delison-mark.png'

/**
 * DELISON logo: the original house/D/hand mark (extracted from DELISON's flier, background removed)
 * next to a typeset wordmark in the logo's own colours – sharper than the raster lettering at small sizes.
 *
 * The supplied logo is a raster image (JPEG/PNG). If DELISON can provide a vector file (SVG/AI/EPS),
 * swap the mark for it in /public/brand/.
 */
export function Logo({
  lang,
  label,
  subline,
  variant = 'default',
}: {
  lang: Locale
  label: string
  subline: string
  variant?: 'default' | 'inverse'
}) {
  return (
    <Link className={`brand brand-${variant}`} href={localePath(lang, '/')} aria-label={label}>
      <Image
        className="brand-mark"
        src={variant === 'inverse' ? markWhite : mark}
        alt=""
        height={48}
        // Already a small, optimised PNG (≈7 KB) – serve it as-is so edges stay crisp
        unoptimized
        priority={variant === 'default'}
      />
      <span className="brand-text" aria-hidden="true">
        <strong>DELISON</strong>
        <span>{subline}</span>
      </span>
    </Link>
  )
}
