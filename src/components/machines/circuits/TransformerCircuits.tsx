import { IoTag } from './IoTag'

/** Two-winding transformer: CRGO core, LV/HV coils, alternating flux, polarity dots. */
export function TransformerTwoWinding() {
  return (
    <svg viewBox="0 0 360 258" className="mx-auto block h-auto w-full min-w-[520px] max-w-[680px] text-neutral-100 [shape-rendering:geometricPrecision]" role="img" aria-label="Two-winding transformer">
      {/* core: outer + inner frame */}
      <rect x="100" y="36" width="160" height="158" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="128" y="62" width="104" height="106" fill="none" stroke="currentColor" strokeWidth="1.5" />

      {/* LV coil: 3 thick turns on left limb */}
      {[80, 102, 124].map((y) => (
        <path key={y} d={`M 100 ${y} q -14 8 0 16`} fill="none" stroke="currentColor" strokeWidth="3" />
      ))}
      <text x="66" y="120" className="fill-neutral-400 font-mono text-[9px]">LV</text>
      <circle cx="112" cy="50" r="3" fill="currentColor" />
      <text x="76" y="200" className="fill-neutral-400 font-mono text-[8px]">a1 · a2</text>

      {/* HV coil: 6 thin turns on right limb */}
      {[74, 90, 106, 122, 138, 154].map((y) => (
        <path key={y} d={`M 260 ${y} q 14 8 0 16`} fill="none" stroke="currentColor" strokeWidth="1.5" />
      ))}
      <text x="282" y="120" className="fill-neutral-400 font-mono text-[9px]">HV</text>
      <circle cx="248" cy="50" r="3" fill="currentColor" />
      <text x="264" y="200" className="fill-neutral-400 font-mono text-[8px]">A1 · A2</text>

      {/* flux symbol + direction hint in the window */}
      <text x="180" y="120" textAnchor="middle" className="fill-accent font-mono text-[11px]">Φ</text>
      <text x="180" y="136" textAnchor="middle" className="fill-neutral-400 font-mono text-[7px]">alternating</text>

      {/* energy-flow strips */}
      <IoTag x={24} y={14} label="ELECTRICAL INPUT" spec="V1 · 50 Hz" dir="in" />
      <IoTag x={336} y={248} label="ELECTRICAL OUTPUT" spec="V2 = V1/K" dir="out" />
    </svg>
  )
}

/** Equivalent circuit: series R01·X01, shunt R0·X0 (OC vs SC mapping). */
export function TransformerEquivCircuit() {
  return (
    <svg viewBox="0 0 360 258" className="mx-auto block h-auto w-full min-w-[520px] max-w-[680px] text-neutral-100 [shape-rendering:geometricPrecision]" role="img" aria-label="Transformer equivalent circuit">
      {/* rails */}
      <line x1="28" y1="60" x2="332" y2="60" stroke="currentColor" strokeWidth="1.5" />
      <line x1="28" y1="180" x2="332" y2="180" stroke="currentColor" strokeWidth="1.5" />
      <text x="28" y="48" className="fill-neutral-400 font-mono text-[9px]">V1</text>
      <text x="320" y="48" className="fill-neutral-400 font-mono text-[9px]">V2</text>

      {/* series impedance */}
      <rect x="64" y="52" width="42" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="85" y="82" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">R01</text>
      <rect x="116" y="52" width="42" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="137" y="82" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">X01</text>

      {/* shunt branch */}
      <line x1="216" y1="60" x2="216" y2="86" stroke="currentColor" strokeWidth="1.5" />
      <rect x="204" y="86" width="24" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="236" y="98" className="fill-neutral-400 font-mono text-[8px]">R0</text>
      <rect x="204" y="118" width="24" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="236" y="130" className="fill-neutral-400 font-mono text-[8px]">X0</text>
      <line x1="216" y1="134" x2="216" y2="180" stroke="currentColor" strokeWidth="1.5" />

      <text x="180" y="212" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">
        OC test → R0 · X0 (shunt) · SC test → R01 · X01 (series)
      </text>

      {/* energy-flow strips */}
      <IoTag x={24} y={14} label="ELECTRICAL INPUT" spec="V1 · 50 Hz" dir="in" />
      <IoTag x={336} y={248} label="ELECTRICAL OUTPUT" spec="V2 = V1/K" dir="out" />
    </svg>
  )
}
