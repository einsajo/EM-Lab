import { Flow } from '../Flow'
import type { CircuitProps } from '../Flow'

/**
 * Synchronous machine: star-connected armature R-Y-B (+N) with rotating
 * DC field F1–F2 via slip rings and exciter box.
 * variant: alternator (flow out) | motor (flow in).
 */
export function SyncCircuit({ variant = 'alternator' }: CircuitProps) {
  const out = variant === 'alternator'
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="Synchronous machine circuit">
      {/* armature: 3 terminals to star point */}
      {[
        { y: 62, id: 'R' },
        { y: 96, id: 'Y' },
        { y: 130, id: 'B' },
      ].map(({ y, id }) => (
        <g key={id}>
          <line x1="24" y1={y} x2="118" y2={y} stroke="currentColor" strokeWidth="1.5" />
          <rect x="92" y={y - 5} width="12" height="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="24" y={y - 8} className="fill-neutral-500 font-mono text-[8px]">{id}</text>
          <line x1="118" y1={y} x2="150" y2="105" stroke="currentColor" strokeWidth="1.2" />
        </g>
      ))}
      <circle cx="150" cy="105" r="3" fill="currentColor" />
      <text x="150" y="90" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">N</text>
      <text x="96" y="170" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">ARMATURE (STATOR)</text>

      {/* rotor with field coil + slip rings */}
      <circle cx="232" cy="105" r="26" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 232 83 L 232 127 M 214 105 L 250 105" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <text x="232" y="150" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">DC FIELD (ROTOR)</text>
      <line x1="258" y1="105" x2="300" y2="105" stroke="currentColor" strokeWidth="2" />
      {[270, 288].map((x) => (
        <rect key={x} x={x - 4} y="97" width="8" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" />
      ))}
      <text x="270" y="90" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">F1</text>
      <text x="288" y="90" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">F2</text>

      {/* exciter */}
      <line x1="270" y1="113" x2="270" y2="160" stroke="currentColor" strokeWidth="1.2" />
      <line x1="288" y1="113" x2="288" y2="160" stroke="currentColor" strokeWidth="1.2" />
      <rect x="240" y="160" width="78" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="279" y="175" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">DC EXCITER</text>

      <g className="text-accent">
        <Flow path="M 24 62 L 118 62" dots={2} reverse={!out} />
        <Flow path="M 24 96 L 118 96" dots={2} dur={3.4} reverse={!out} />
        <Flow path="M 24 130 L 118 130" dots={2} dur={3.8} reverse={!out} />
        <Flow path="M 279 182 L 279 113" dots={2} dur={2.5} />
      </g>
    </svg>
  )
}
