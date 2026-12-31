import { MeterBadge } from '../MeterBadge'
import { FlowDots, Machine } from './shared'
import type { CircuitProps } from './shared'

/** DC-1 Part A: OCC — prime mover + self-excited shunt generator. */
export function OccCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 380 230" className="w-full text-neutral-300" role="img" aria-label="OCC circuit">
      {/* prime mover */}
      <rect x="24" y="86" width="96" height="52" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="72" y="106" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">PRIME MOVER</text>
      <text x="72" y="120" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">DC SHUNT MOTOR</text>
      <text x="72" y="132" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">3-PT STARTER</text>
      <line x1="120" y1="112" x2="176" y2="112" stroke="currentColor" strokeWidth="2.5" />
      <text x="72" y="76" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">220V DC</text>

      {/* generator */}
      <Machine cx={200} cy={112} letter="G" />
      <text x="182" y="152" className="fill-neutral-500 font-mono text-[8px]">A1</text>
      <text x="206" y="152" className="fill-neutral-500 font-mono text-[8px]">A2</text>

      {/* field branch: G top → Rh → A1(If) → S2 → back */}
      <path d="M 200 88 L 200 52 L 240 52" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="240" y="44" width="52" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="266" y="40" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">FIELD Rh</text>
      <line x1="292" y1="52" x2="306" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="340" cy="52" r="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="356" cy="52" r="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <line x1="340" y1="52" x2="354" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <text x="348" y="38" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">S2</text>
      <path d="M 356 52 L 356 112 L 224 112" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="266" y="70" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">E1–E2</text>

      {/* V1 across generator output */}
      <path d="M 188 136 L 160 160 M 212 136 L 184 160" fill="none" stroke="currentColor" strokeWidth="1.2" />

      <MeterBadge at={[310, 52]} id="A1" label="If" active={activeMeter === 'A1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[150, 176]} id="V1" label="Eo" active={activeMeter === 'V1'} playing={playing} onMeter={onMeter} />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 200 88 L 200 52 L 340 52 L 356 52 L 356 112 L 224 112" dur={4} />
        </g>
      )}
    </svg>
  )
}

/** DC-1 Part B: Load test — M–G set + load bank with meters. */
export function DcLoadCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 380 230" className="w-full text-neutral-300" role="img" aria-label="DC load test circuit">
      <rect x="24" y="86" width="96" height="52" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="72" y="106" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">PRIME MOVER</text>
      <text x="72" y="120" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">DC SHUNT MOTOR</text>
      <line x1="120" y1="112" x2="176" y2="112" stroke="currentColor" strokeWidth="2.5" />
      <text x="72" y="76" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">220V DC</text>

      <Machine cx={200} cy={112} letter="G" />

      {/* field branch with A1(If) */}
      <path d="M 200 88 L 200 52 L 240 52" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="240" y="44" width="52" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="266" y="40" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">FIELD Rh</text>
      <line x1="292" y1="52" x2="306" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 340 52 L 356 52 L 356 112 L 224 112" fill="none" stroke="currentColor" strokeWidth="1.5" />

      {/* load path: A2 top → load bank right side, V1 across load */}
      <path d="M 212 136 L 300 136 L 340 136 L 340 120" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polyline points="340,120 334,104 346,88 334,72 346,56 340,48" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="340" y1="48" x2="340" y2="20" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 340 20 L 340 8 L 224 8 L 200 8 L 200 88" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="0" />
      <text x="300" y="18" className="fill-neutral-500 font-mono text-[7px]">LOAD BANK</text>
      <path d="M 188 136 L 168 168 M 236 136 L 184 168" fill="none" stroke="currentColor" strokeWidth="1.2" />

      <MeterBadge at={[310, 52]} id="A1" label="If" active={activeMeter === 'A1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[300, 100]} id="A2" label="IL" active={activeMeter === 'A2'} playing={playing} onMeter={onMeter} />
      <MeterBadge at={[156, 184]} id="V1" label="Vt" active={activeMeter === 'V1'} playing={playing} onMeter={onMeter} />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 212 136 L 340 136 L 340 8 L 200 8 L 200 88" dur={4} />
          <FlowDots path="M 200 88 L 200 52 L 306 52 L 340 52 L 356 112 L 224 112" dur={4} />
        </g>
      )}
    </svg>
  )
}

/** DC-2 Part A: Swinburne's no-load test. */
export function SwinburneCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 380 230" className="w-full text-neutral-300" role="img" aria-label="Swinburne test circuit">
      <line x1="24" y1="44" x2="356" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="190" x2="356" y2="190" stroke="currentColor" strokeWidth="1.5" />
      <text x="24" y="36" className="fill-neutral-500 font-mono text-[9px]">220V DC +</text>
      <text x="24" y="206" className="fill-neutral-500 font-mono text-[9px]">−</text>

      {/* 3-pt starter */}
      <rect x="120" y="36" width="70" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="155" y="32" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">3-PT STARTER</text>

      {/* motor */}
      <line x1="230" y1="44" x2="230" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <Machine cx={230} cy={120} letter="M" />
      <line x1="230" y1="144" x2="230" y2="190" stroke="currentColor" strokeWidth="1.5" />
      <text x="202" y="104" className="fill-neutral-500 font-mono text-[8px]">A1</text>
      <text x="202" y="152" className="fill-neutral-500 font-mono text-[8px]">A2</text>

      {/* field branch F with Rh + A2(Ish) */}
      <line x1="300" y1="44" x2="300" y2="86" stroke="currentColor" strokeWidth="1.5" />
      <rect x="288" y="86" width="24" height="38" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="268" y="108" className="fill-neutral-500 font-mono text-[7px]">FIELD Rh</text>
      <line x1="300" y1="124" x2="300" y2="190" stroke="currentColor" strokeWidth="1.5" />
      <text x="318" y="70" className="fill-neutral-500 font-mono text-[7px]">F1–F2</text>

      <MeterBadge at={[86, 44]} id="A1" label="Io" active={activeMeter === 'A1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[300, 148]} id="A2" label="Ish" active={activeMeter === 'A2'} playing={playing} onMeter={onMeter} />
      <MeterBadge at={[60, 160]} id="V1" label="V" active={activeMeter === 'V1'} playing={playing} onMeter={onMeter} />
      <path d="M 60 44 L 60 149 M 60 171 L 60 190" fill="none" stroke="currentColor" strokeWidth="1.2" />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 24 44 L 356 44" dur={3} />
          <FlowDots path="M 300 44 L 300 190" dots={2} dur={3} />
        </g>
      )}
    </svg>
  )
}

/** DC-2 Part B: Brake test on shunt motor. */
export function BrakeShuntCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 380 230" className="w-full text-neutral-300" role="img" aria-label="Brake test circuit (shunt motor)">
      <line x1="24" y1="44" x2="356" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="190" x2="356" y2="190" stroke="currentColor" strokeWidth="1.5" />
      <text x="24" y="36" className="fill-neutral-500 font-mono text-[9px]">220V DC +</text>

      {/* field branch with A1(If) */}
      <line x1="90" y1="44" x2="90" y2="86" stroke="currentColor" strokeWidth="1.5" />
      <rect x="78" y="86" width="24" height="38" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="56" y="108" className="fill-neutral-500 font-mono text-[7px]">FIELD Rh</text>
      <line x1="90" y1="124" x2="90" y2="190" stroke="currentColor" strokeWidth="1.5" />

      {/* motor + brake drum */}
      <line x1="230" y1="44" x2="230" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <Machine cx={230} cy={120} letter="M" />
      <line x1="230" y1="144" x2="230" y2="190" stroke="currentColor" strokeWidth="1.5" />
      <line x1="254" y1="120" x2="300" y2="120" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="316" cy="120" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 300 108 A 16 16 0 0 1 332 108" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M 300 132 A 16 16 0 0 0 332 132" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="316" y="152" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">BRAKE DRUM</text>
      <text x="316" y="100" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">S1</text>
      <text x="316" y="146" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">S2</text>

      <MeterBadge at={[160, 44]} id="A2" label="I" active={activeMeter === 'A2'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[90, 148]} id="A1" label="If" active={activeMeter === 'A1'} playing={playing} onMeter={onMeter} labelSide="left" />
      <MeterBadge at={[150, 160]} id="V1" label="V" active={activeMeter === 'V1'} playing={playing} onMeter={onMeter} />
      <path d="M 150 44 L 150 149 M 150 171 L 150 190" fill="none" stroke="currentColor" strokeWidth="1.2" />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 24 44 L 356 44" dur={3} />
          <FlowDots path="M 90 44 L 90 190" dots={2} dur={3} />
        </g>
      )}
    </svg>
  )
}

/** DC-3: Brake test on series motor. */
export function BrakeSeriesCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 380 230" className="w-full text-neutral-300" role="img" aria-label="Brake test circuit (series motor)">
      <line x1="24" y1="44" x2="356" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="190" x2="356" y2="190" stroke="currentColor" strokeWidth="1.5" />
      <text x="24" y="36" className="fill-neutral-500 font-mono text-[9px]">220V DC +</text>

      {/* starting Rh */}
      <rect x="60" y="36" width="60" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="90" y="32" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">START Rh (MAX)</text>

      {/* series field D1–D2 */}
      <rect x="170" y="36" width="44" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="192" y="32" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">D1–D2</text>

      {/* motor + brake drum */}
      <line x1="250" y1="44" x2="250" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <Machine cx={250} cy={120} letter="M" />
      <line x1="250" y1="144" x2="250" y2="190" stroke="currentColor" strokeWidth="1.5" />
      <line x1="274" y1="120" x2="310" y2="120" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="326" cy="120" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 310 108 A 16 16 0 0 1 342 108" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M 310 132 A 16 16 0 0 0 342 132" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="326" y="100" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">S1</text>
      <text x="326" y="146" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">S2</text>

      <MeterBadge at={[140, 44]} id="A1" label="I" active={activeMeter === 'A1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[150, 160]} id="V1" label="V" active={activeMeter === 'V1'} playing={playing} onMeter={onMeter} />
      <path d="M 150 44 L 150 149 M 150 171 L 150 190" fill="none" stroke="currentColor" strokeWidth="1.2" />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 24 44 L 356 44" dur={3} />
        </g>
      )}
    </svg>
  )
}
