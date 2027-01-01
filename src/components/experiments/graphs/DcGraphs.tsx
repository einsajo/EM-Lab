import { Axes, Mark } from './shared'

/** OCC curves: E0 vs If at two speeds + Rc tangent + Rsh line. */
export function OccCurves() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="OCC curves">
      <Axes x="If (A) →" y="E0 (V)" />
      {/* N1 curve */}
      <path d="M 36 190 C 90 180, 130 110, 190 60 C 230 30, 290 22, 336 20" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" />
      {/* N2 curve */}
      <path d="M 36 190 C 90 184, 130 130, 190 90 C 230 66, 290 60, 336 58" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" className="text-neutral-400" />
      {/* Rc tangent */}
      <line x1="36" y1="190" x2="150" y2="52" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" className="text-neutral-500" />
      {/* Rsh line */}
      <line x1="36" y1="190" x2="336" y2="96" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" className="text-neutral-500" />
      <Mark x={292} y={78} label="build-up limit" dy={14} />
      <text x="300" y="34" className="fill-accent font-mono text-[8px]">N1 = 1500</text>
      <text x="300" y="66" className="fill-neutral-400 font-mono text-[8px]">N2 = 1200</text>
      <text x="72" y="138" className="fill-neutral-500 font-mono text-[7px]">Rc tangent</text>
      <text x="250" y="130" className="fill-neutral-500 font-mono text-[7px]">Rsh line</text>
    </svg>
  )
}

/** Load test: external + internal droop with AR and IaRa drops. */
export function LoadCurves() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Load characteristics">
      <Axes x="IL (A) →" y="V (V)" />
      {/* Eg internal */}
      <line x1="36" y1="46" x2="320" y2="96" stroke="currentColor" strokeWidth="2" className="text-accent" />
      {/* Vt external */}
      <line x1="36" y1="54" x2="320" y2="118" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" className="text-neutral-300" />
      {/* IaRa line */}
      <line x1="36" y1="190" x2="240" y2="76" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" className="text-neutral-500" />
      {/* drop brackets at end */}
      <line x1="320" y1="96" x2="320" y2="118" stroke="currentColor" strokeWidth="1.5" className="text-trap" />
      <line x1="36" y1="46" x2="36" y2="54" stroke="currentColor" strokeWidth="1.5" className="text-trap" />
      <text x="300" y="42" className="fill-accent font-mono text-[8px]">Eg vs Ia</text>
      <text x="268" y="140" className="fill-neutral-300 font-mono text-[8px]">Vt vs IL</text>
      <text x="326" y="108" className="fill-trap font-mono text-[7px]">AR drop</text>
      <text x="16" y="52" className="fill-trap font-mono text-[7px]">AR</text>
      <text x="150" y="120" className="fill-neutral-500 font-mono text-[7px]">Ia·Ra line</text>
    </svg>
  )
}

/** Swinburne: efficiency vs output for generator and motor. */
export function EtaCurves() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Efficiency curves">
      <Axes x="Output (W) →" y="%η" />
      {/* generator curve — peaks higher */}
      <path d="M 36 190 C 100 120, 160 78, 230 84 C 280 90, 310 108, 336 122" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" />
      {/* motor curve */}
      <path d="M 36 190 C 100 130, 160 96, 230 102 C 280 108, 310 122, 336 134" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" className="text-neutral-300" />
      <Mark x={230} y={84} label="gen peak ≈ 82%" />
      <Mark x={230} y={102} label="motor peak ≈ 79%" dy={16} />
      <text x="300" y="70" className="fill-accent font-mono text-[8px]">GEN</text>
      <text x="300" y="146" className="fill-neutral-300 font-mono text-[8px]">MOTOR</text>
    </svg>
  )
}

interface PanelProps {
  x: string
  curves: Array<{ d: string; cls: string; label: string; lx: number; ly: number }>
}

function MiniPanel({ x, curves }: PanelProps) {
  return (
    <g>
      <line x1="0" y1="0" x2="0" y2="90" stroke="currentColor" strokeWidth="1" className="text-neutral-500" />
      <line x1="0" y1="90" x2="104" y2="90" stroke="currentColor" strokeWidth="1" className="text-neutral-500" />
      <text x="104" y="102" textAnchor="end" stroke="none" className="fill-neutral-500 font-mono text-[7px]">{x}</text>
      {curves.map((c, i) => (
        <g key={i}>
          <path d={c.d} fill="none" stroke="currentColor" strokeWidth="1.6" className={c.cls} />
          <text x={c.lx} y={c.ly} stroke="none" className={`font-mono text-[7px] ${c.cls.replace('text-', 'fill-')}`}>{c.label}</text>
        </g>
      ))}
    </g>
  )
}

/** Brake test (shunt): performance / electrical / mechanical mini panels. */
export function BrakeShuntCurves() {
  return (
    <svg viewBox="0 0 360 150" className="w-full text-neutral-300" role="img" aria-label="Shunt motor brake curves">
      <g transform="translate(20 20)">
        <MiniPanel x="Pout →" curves={[
          { d: 'M 0 80 C 30 40, 70 26, 100 30', cls: 'text-accent', label: 'η', lx: 78, ly: 26 },
          { d: 'M 0 20 L 100 26', cls: 'text-neutral-400', label: 'N', lx: 78, ly: 22 },
        ]} />
      </g>
      <g transform="translate(138 20)">
        <MiniPanel x="Ia →" curves={[
          { d: 'M 0 90 L 100 10', cls: 'text-accent', label: 'T ∝ Ia', lx: 60, ly: 24 },
        ]} />
      </g>
      <g transform="translate(256 20)">
        <MiniPanel x="T →" curves={[
          { d: 'M 0 16 C 40 22, 80 34, 100 44', cls: 'text-accent', label: 'N (droops slightly)', lx: 18, ly: 14 },
        ]} />
      </g>
      <text x="72" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">PERFORMANCE</text>
      <text x="190" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">ELECTRICAL</text>
      <text x="308" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">MECHANICAL</text>
    </svg>
  )
}

/** Brake test (series): same three panels, series shapes. */
export function BrakeSeriesCurves() {
  return (
    <svg viewBox="0 0 360 150" className="w-full text-neutral-300" role="img" aria-label="Series motor brake curves">
      <g transform="translate(20 20)">
        <MiniPanel x="Pout →" curves={[
          { d: 'M 0 80 C 30 40, 70 26, 100 30', cls: 'text-accent', label: 'η', lx: 78, ly: 26 },
          { d: 'M 0 10 C 40 30, 80 50, 100 62', cls: 'text-neutral-400', label: 'N (falls)', lx: 66, ly: 58 },
        ]} />
      </g>
      <g transform="translate(138 20)">
        <MiniPanel x="Ia →" curves={[
          { d: 'M 0 90 C 30 60, 60 30, 100 18', cls: 'text-accent', label: 'T ∝ Ia² → Ia', lx: 30, ly: 60 },
        ]} />
      </g>
      <g transform="translate(256 20)">
        <MiniPanel x="T →" curves={[
          { d: 'M 2 8 C 14 50, 40 76, 100 84', cls: 'text-accent', label: 'N (hyperbolic)', lx: 22, ly: 30 },
        ]} />
      </g>
      <text x="72" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">PERFORMANCE</text>
      <text x="190" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">ELECTRICAL</text>
      <text x="308" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">MECHANICAL</text>
    </svg>
  )
}
