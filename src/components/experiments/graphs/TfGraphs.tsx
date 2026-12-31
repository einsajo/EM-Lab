import { Axes, Mark } from './shared'

/** TF-1 combined: %η vs output + %Reg vs PF with zero-reg crossing. */
export function TfCombinedCurves() {
  return (
    <svg viewBox="0 0 360 240" className="w-full text-neutral-300" role="img" aria-label="Transformer efficiency and regulation curves">
      {/* top: eta vs output */}
      <g transform="translate(0 -8)">
        <Axes x="Output (W) →" y="%η" h={90} />
        <path d="M 36 116 C 90 60, 150 44, 210 52 C 270 60, 310 78, 336 92" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" />
        <Mark x={196} y={46} label="peak where Wi = Wcu" />
      </g>
      {/* bottom: reg vs PF */}
      <g transform="translate(0 116)">
        <Axes x="PF (lead → lag) →" y="%Reg" h={90} />
        <line x1="20" y1="40" x2="352" y2="150" stroke="currentColor" strokeWidth="2" className="text-accent" />
        <line x1="36" y1="128" x2="336" y2="128" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" className="text-neutral-600" />
        <Mark x={112} y={62} label="zero-reg (leading PF)" />
        <text x="24" y="30" className="fill-neutral-500 font-mono text-[7px]">LEAD</text>
        <text x="330" y="160" className="fill-neutral-500 font-mono text-[7px]">LAG</text>
      </g>
    </svg>
  )
}

/** TF-2: %η vs output (peak) + %Reg vs output (rising). */
export function TfLoadCurves() {
  return (
    <svg viewBox="0 0 360 240" className="w-full text-neutral-300" role="img" aria-label="Load test curves">
      <g transform="translate(0 -8)">
        <Axes x="Output (W) →" y="%η" h={90} />
        <path d="M 36 116 C 90 60, 150 44, 210 52 C 270 60, 310 78, 336 92" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" />
        <Mark x={196} y={46} label="η peak (Wi = Wcu)" />
      </g>
      <g transform="translate(0 116)">
        <Axes x="I2 (A) →" y="%Reg" h={90} />
        <line x1="36" y1="128" x2="336" y2="52" stroke="currentColor" strokeWidth="2" className="text-accent" />
        <Mark x={240} y={84} label="≈ linear rise at UPF" />
      </g>
    </svg>
  )
}
