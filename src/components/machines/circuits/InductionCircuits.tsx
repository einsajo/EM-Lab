import { Flow } from '../Flow'

/** Squirrel cage IM: 3-ph stator supply, shorted cage rotor. */
export function InductionCage() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Squirrel cage induction motor circuit">
      {/* 3-phase supply lines */}
      {[
        { y: 62, l: 'L1', t: 'U1–U2' },
        { y: 96, l: 'L2', t: 'V1–V2' },
        { y: 130, l: 'L3', t: 'W1–W2' },
      ].map(({ y, l, t }) => (
        <g key={l}>
          <line x1="24" y1={y} x2="150" y2={y} stroke="currentColor" strokeWidth="1.5" />
          <text x="24" y={y - 8} className="fill-neutral-500 font-mono text-[8px]">{l}</text>
          <rect x="92" y={y - 5} width="12" height="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="112" y={y + 3} className="fill-neutral-500 font-mono text-[7px]">{t}</text>
        </g>
      ))}

      {/* stator + cage rotor */}
      <circle cx="205" cy="105" r="58" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="205" cy="105" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4
        return <circle key={i} cx={205 + 32 * Math.sin(a)} cy={105 - 32 * Math.cos(a)} r="3" fill="currentColor" />
      })}
      <text x="205" y="46" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">STATOR 3~</text>
      <text x="205" y="109" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">CAGE</text>

      {/* shaft */}
      <line x1="237" y1="105" x2="310" y2="105" stroke="currentColor" strokeWidth="2.5" />

      <g className="text-accent">
        <Flow path="M 24 62 L 150 62" dots={2} />
        <Flow path="M 24 96 L 150 96" dots={2} dur={3.4} />
        <Flow path="M 24 130 L 150 130" dots={2} dur={3.8} />
      </g>
    </svg>
  )
}

/** Slip ring IM: stator + wound rotor to 3 rings K-L-M and external resistance. */
export function InductionSlipRing() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Slip ring induction motor circuit">
      {[
        { y: 62, l: 'L1', t: 'U–V–W' },
        { y: 96, l: 'L2', t: '' },
        { y: 130, l: 'L3', t: '' },
      ].map(({ y, l, t }) => (
        <g key={l}>
          <line x1="24" y1={y} x2="150" y2={y} stroke="currentColor" strokeWidth="1.5" />
          <text x="24" y={y - 8} className="fill-neutral-500 font-mono text-[8px]">{l}</text>
          {t && <text x="96" y={y + 3} className="fill-neutral-500 font-mono text-[7px]">{t}</text>}
        </g>
      ))}

      {/* stator + wound rotor (star) */}
      <circle cx="205" cy="105" r="58" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="205" cy="105" r="30" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M 205 105 L 205 79 M 205 105 L 183 118 M 205 105 L 227 118" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <text x="205" y="46" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">STATOR 3~</text>

      {/* shaft + slip rings */}
      <line x1="235" y1="105" x2="310" y2="105" stroke="currentColor" strokeWidth="2.5" />
      {[
        { x: 248, id: 'K' },
        { x: 268, id: 'L' },
        { x: 288, id: 'M' },
      ].map(({ x, id }) => (
        <g key={id}>
          <rect x={x - 4} y="97" width="8" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <line x1={x} y1="113" x2={x} y2="150" stroke="currentColor" strokeWidth="1.2" />
          <text x={x} y="162" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">{id}</text>
        </g>
      ))}

      {/* external rotor resistance */}
      {[248, 268, 288].map((x) => (
        <polyline
          key={x}
          points={`${x - 12},186 ${x - 8},178 ${x - 4},186 ${x},178 ${x + 4},186 ${x + 8},178 ${x + 12},186`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      ))}
      <line x1="236" y1="186" x2="300" y2="186" stroke="currentColor" strokeWidth="1.2" />
      <text x="268" y="206" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">ROTOR R (start at MAX)</text>

      <g className="text-accent">
        <Flow path="M 24 62 L 150 62" dots={2} />
        <Flow path="M 24 96 L 150 96" dots={2} dur={3.4} />
        <Flow path="M 24 130 L 150 130" dots={2} dur={3.8} />
      </g>
    </svg>
  )
}

/** 1-phase IM: main winding U1-U2 + auxiliary Z1-Z2 with capacitor & centrifugal switch. */
export function InductionSinglePhase() {
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Single-phase induction motor circuit">
      {/* rails */}
      <line x1="24" y1="44" x2="336" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="196" x2="336" y2="196" stroke="currentColor" strokeWidth="1.5" />
      <text x="24" y="36" className="fill-neutral-500 font-mono text-[9px]">L</text>
      <text x="24" y="210" className="fill-neutral-500 font-mono text-[9px]">N</text>

      {/* main winding branch */}
      <line x1="120" y1="44" x2="120" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <rect x="104" y="96" width="32" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="120" y="124" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">MAIN</text>
      <text x="144" y="102" className="fill-neutral-500 font-mono text-[7px]">U1</text>
      <text x="144" y="142" className="fill-neutral-500 font-mono text-[7px]">U2</text>
      <line x1="120" y1="144" x2="120" y2="196" stroke="currentColor" strokeWidth="1.5" />

      {/* auxiliary branch: capacitor + switch + aux winding */}
      <line x1="220" y1="44" x2="220" y2="70" stroke="currentColor" strokeWidth="1.5" />
      <line x1="212" y1="70" x2="228" y2="70" stroke="currentColor" strokeWidth="2.5" />
      <line x1="212" y1="78" x2="228" y2="78" stroke="currentColor" strokeWidth="2.5" />
      <text x="238" y="78" className="fill-neutral-500 font-mono text-[8px]">C</text>
      <line x1="220" y1="78" x2="220" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <line x1="220" y1="96" x2="236" y2="90" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="220" cy="96" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="238" cy="89" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text x="246" y="94" className="fill-neutral-500 font-mono text-[7px]">CENT SW</text>
      <line x1="238" y1="89" x2="244" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <rect x="204" y="96" width="32" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="220" y="124" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">AUX</text>
      <text x="184" y="102" className="fill-neutral-500 font-mono text-[7px]">Z1</text>
      <text x="184" y="142" className="fill-neutral-500 font-mono text-[7px]">Z2</text>
      <line x1="220" y1="144" x2="220" y2="196" stroke="currentColor" strokeWidth="1.5" />

      {/* motor circle */}
      <circle cx="310" cy="120" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="310" y="124" textAnchor="middle" className="fill-neutral-200 font-mono text-[9px]">M 1~</text>

      <g className="text-accent">
        <Flow path="M 24 44 L 336 44" dots={3} />
        <Flow path="M 24 196 L 336 196" dots={3} reverse />
      </g>
    </svg>
  )
}
