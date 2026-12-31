import { Flow } from '../Flow'

/** Two-winding transformer: CRGO core, LV/HV coils, alternating flux, polarity dots. */
export function TransformerTwoWinding() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Two-winding transformer">
      {/* core: outer + inner frame */}
      <rect x="100" y="36" width="160" height="158" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="128" y="62" width="104" height="106" fill="none" stroke="currentColor" strokeWidth="1.5" />

      {/* LV coil: 3 thick turns on left limb */}
      {[80, 102, 124].map((y) => (
        <path key={y} d={`M 100 ${y} q -14 8 0 16`} fill="none" stroke="currentColor" strokeWidth="3" />
      ))}
      <text x="66" y="120" className="fill-neutral-500 font-mono text-[9px]">LV</text>
      <circle cx="112" cy="50" r="3" fill="currentColor" />
      <text x="76" y="200" className="fill-neutral-500 font-mono text-[8px]">a1 · a2</text>

      {/* HV coil: 6 thin turns on right limb */}
      {[74, 90, 106, 122, 138, 154].map((y) => (
        <path key={y} d={`M 260 ${y} q 14 8 0 16`} fill="none" stroke="currentColor" strokeWidth="1.5" />
      ))}
      <text x="282" y="120" className="fill-neutral-500 font-mono text-[9px]">HV</text>
      <circle cx="248" cy="50" r="3" fill="currentColor" />
      <text x="264" y="200" className="fill-neutral-500 font-mono text-[8px]">A1 · A2</text>

      {/* flux symbol in the window */}
      <text x="180" y="120" textAnchor="middle" className="fill-accent font-mono text-[11px]">Φ</text>

      {/* alternating flux around the core loop */}
      <g className="text-accent">
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            r="3"
            fill="currentColor"
            style={{
              offsetPath:
                "path('M 140 44 L 240 44 Q 252 44 252 56 L 252 174 Q 252 186 240 186 L 140 186 Q 128 186 128 174 L 128 56 Q 128 44 140 44 Z')",
              animation: 'd-flow 5s ease-in-out infinite alternate',
              animationDelay: `${-i * 1.6}s`,
            }}
          />
        ))}
      </g>
    </svg>
  )
}

/** Equivalent circuit: series R01·X01, shunt R0·X0 (OC vs SC mapping). */
export function TransformerEquivCircuit() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Transformer equivalent circuit">
      {/* rails */}
      <line x1="28" y1="60" x2="332" y2="60" stroke="currentColor" strokeWidth="1.5" />
      <line x1="28" y1="180" x2="332" y2="180" stroke="currentColor" strokeWidth="1.5" />
      <text x="28" y="48" className="fill-neutral-500 font-mono text-[9px]">V1</text>
      <text x="320" y="48" className="fill-neutral-500 font-mono text-[9px]">V2</text>

      {/* series impedance */}
      <rect x="64" y="52" width="42" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="85" y="82" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">R01</text>
      <rect x="116" y="52" width="42" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="137" y="82" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">X01</text>

      {/* shunt branch */}
      <line x1="216" y1="60" x2="216" y2="86" stroke="currentColor" strokeWidth="1.5" />
      <rect x="204" y="86" width="24" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="236" y="98" className="fill-neutral-500 font-mono text-[8px]">R0</text>
      <rect x="204" y="118" width="24" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="236" y="130" className="fill-neutral-500 font-mono text-[8px]">X0</text>
      <line x1="216" y1="134" x2="216" y2="180" stroke="currentColor" strokeWidth="1.5" />

      <text x="180" y="212" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">
        OC test → R0 · X0 (shunt) · SC test → R01 · X01 (series)
      </text>

      <g className="text-accent">
        <Flow path="M 28 60 L 332 60" dur={3.5} />
        <Flow path="M 216 60 L 216 180" dots={2} dur={2.5} />
      </g>
    </svg>
  )
}
