/**
 * Schematic service-area illustration – deliberately not an embedded map
 * (no third-party requests, brief section 08/10). Positions are approximate.
 * District names are proper nouns and stay German; only the Neukölln label is translated.
 */
const places: { name: string; x: number; y: number; lx: number; ly: number; accent?: boolean }[] = [
  { name: 'Baumschulenweg', x: 175, y: 150, lx: 186, ly: 155 },
  { name: 'Adlershof', x: 250, y: 225, lx: 261, ly: 230 },
  { name: 'Köpenick', x: 345, y: 175, lx: 356, ly: 180 },
  { name: 'Friedrichshagen', x: 400, y: 110, lx: 345, ly: 95 },
  { name: 'Altglienicke', x: 215, y: 295, lx: 226, ly: 300 },
  { name: 'Rudow', x: 130, y: 270, lx: 88, ly: 296 },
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
  const all = [...places, { name: neukoelln, x: 95, y: 160, lx: 28, ly: 143, accent: true }]
  return (
    <figure className="area-visual">
      <svg viewBox="0 0 500 400" role="img" aria-label={label}>
        <rect width="500" height="400" fill="#f9fbfd" />
        <g stroke="#e3e9f2" strokeWidth="1">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${(i + 1) * 40}h500`} />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <path key={`v${i}`} d={`M${(i + 1) * 40} 0v400`} />
          ))}
        </g>
        <path
          d="M-10 250 C 80 230, 140 270, 210 240 S 330 200, 380 230 S 470 300, 520 280"
          fill="none"
          stroke="#bcd3ec"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M330 120 C 380 110, 440 140, 470 120"
          fill="none"
          stroke="#bcd3ec"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M120 70 C 200 40, 330 60, 400 110 S 460 250, 400 320 S 220 360, 140 320 S 60 180, 120 70z"
          fill="#095ea7"
          fillOpacity=".08"
          stroke="#095ea7"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <g fontFamily="var(--font)" fontSize="13" fontWeight="600" fill="#1b2f5b">
          {all.map((p) => (
            <g key={p.x}>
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
