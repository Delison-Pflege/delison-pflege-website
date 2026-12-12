/**
 * Schematic service-area illustration – deliberately not an embedded map
 * (no third-party requests, brief section 08/10). Positions are approximate.
 * Positions follow the real geography (east and south-east Berlin), simplified.
 * District names are proper nouns and stay German; only the Neukölln label is translated.
 */
const places: { name: string; x: number; y: number; lx: number; ly: number; accent?: boolean }[] = [
  { name: 'Marzahn', x: 252, y: 79, lx: 263, ly: 84 },
  { name: 'Hellersdorf', x: 330, y: 104, lx: 341, ly: 109 },
  { name: 'Lichtenberg', x: 179, y: 143, lx: 190, ly: 148 },
  { name: 'Baumschulenweg', x: 160, y: 274, lx: 171, ly: 279 },
  { name: 'Köpenick', x: 295, y: 325, lx: 306, ly: 312 },
  { name: 'Friedrichshagen', x: 364, y: 290, lx: 318, ly: 275 },
  { name: 'Adlershof', x: 247, y: 355, lx: 258, ly: 360 },
  { name: 'Altglienicke', x: 247, y: 411, lx: 258, ly: 416 },
  { name: 'Rudow', x: 175, y: 397, lx: 126, ly: 402 },
]

export function AreaIllustration({
  caption,
  label,
  neukoelln,
}: {
  caption: string
  label: string
  neukoelln: string
}) {
  const all = [...places, { name: neukoelln, x: 83, y: 251, lx: 24, ly: 236, accent: true }]
  return (
    <figure className="area-visual">
      <svg viewBox="0 0 460 460" role="img" aria-label={label}>
        <rect width="460" height="460" fill="#f9fbfd" />
        <g stroke="#e3e9f2" strokeWidth="1">
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${(i + 1) * 40}h460`} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`v${i}`} d={`M${(i + 1) * 40} 0v460`} />
          ))}
        </g>
        {/* Spree, Dahme and Müggelsee (schematic) */}
        <path
          d="M470 330 C 420 318, 340 330, 292 330 S 200 290, 140 262 S 50 225, -10 218"
          fill="none"
          stroke="#bcd3ec"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M292 332 C 286 370, 300 410, 330 470"
          fill="none"
          stroke="#bcd3ec"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse cx="405" cy="338" rx="34" ry="17" fill="#bcd3ec" />
        <path
          d="M215 40 C 300 30, 400 50, 412 120 S 438 300, 390 365 S 290 452, 200 440 S 70 380, 44 260 S 110 55, 215 40z"
          fill="#095ea7"
          fillOpacity=".08"
          stroke="#095ea7"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <g fontFamily="var(--font)" fontSize="13" fontWeight="600" fill="#1b2f5b">
          {all.map((p) => (
            <g key={p.name}>
              <circle cx={p.x} cy={p.y} r="6" fill={p.accent ? '#b3202a' : '#095ea7'} />
              <text x={p.lx} y={p.ly}>
                {p.name}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
