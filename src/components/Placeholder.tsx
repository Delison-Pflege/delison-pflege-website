import { isProduction } from '@/content/site'

/**
 * Renders `children` when a confirmed value exists. Otherwise:
 * - staging/dev: a yellow dashed marker naming what is missing
 * - production: nothing at all (brief: no placeholders or invented data on the live site)
 */
export function Confirmed({
  value,
  label,
  children,
}: {
  value: unknown
  label: string
  children?: React.ReactNode
}) {
  if (value !== null && value !== undefined && value !== '') return <>{children}</>
  if (isProduction) return null
  return (
    <span className="ph" title="Wird vor Veröffentlichung von DELISON ergänzt">
      {label}
    </span>
  )
}
