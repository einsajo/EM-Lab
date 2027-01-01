import { IoTag } from './IoTag'
import type { CircuitProps } from './IoTag'

/**
 * Synchronous machine: star-connected armature R-Y-B (+N) with rotating
 * DC field F1–F2 via slip rings and exciter box.
 * variant: alternator (mech in, electrical out) | motor (electrical in, mech out).
 */
export function SyncCircuit({ variant = 'alternator' }: CircuitProps) {
  const out = variant === 'alternator'
  return (
    <svg viewBox="0 0 360 258" className="mx-auto block h-auto w-full min-w-[520px] max-w-[680px] text-neutral-100 [shape-rendering:geometricPrecision]" role="img" aria-label="Synchronous machine circuit">
      {/* armature: 3 terminals to star point */}
      {[
        { y: 62, id: 'R' },
        { y: 96, id: 'Y' },
        { y: 130, id: 'B' },
      ].map(({ y, id }) => (
        <g key={id}>
          <line x1="24" y1={y} x2="118" y2={y} stroke="currentColor" strokeWidth="1.5" />
          <rect x="92" y={y - 5} width="12" height="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="24" y={y - 8} className="fill-neutral-400 font-mono text-[8px]">{id}</text>
          <line x1="118" y1={y} x2="150" y2="105" stroke="currentColor" strokeWidth="1.2" />
        </g>
      ))}
      <circle cx="150" cy="105" r="3" fill="currentColor" />
      <text x="150" y="90" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">N</text>
      <text x="96" y="170" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">ARMATURE (STATOR)</text>

      {/* rotor with field coil + slip rings */}
      <circle cx="232" cy="105" r="26" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 232 83 L 232 127 M 214 105 L 250 105" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <text x="232" y="150" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">DC FIELD (ROTOR)</text>
      <line x1="258" y1="105" x2="300" y2="105" stroke="currentColor" strokeWidth="2" />
      {[270, 288].map((x) => (
        <rect key={x} x={x - 4} y="97" width="8" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" />
      ))}
      <text x="270" y="90" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">F1</text>
      <text x="288" y="90" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">F2</text>

      {/* exciter */}
      <line x1="270" y1="113" x2="270" y2="160" stroke="currentColor" strokeWidth="1.2" />
      <line x1="288" y1="113" x2="288" y2="160" stroke="currentColor" strokeWidth="1.2" />
      <rect x="240" y="160" width="78" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="279" y="175" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">DC EXCITER</text>

      {/* energy-flow strips */}
      {out ? (
        <>
          <IoTag x={24} y={14} label="MECHANICAL INPUT" spec="prime mover at Ns" dir="in" />
          <IoTag x={336} y={248} label="ELECTRICAL OUTPUT" spec="3-φ · f = P·Ns/120" dir="out" />
        </>
      ) : (
        <>
          <IoTag x={24} y={14} label="ELECTRICAL INPUT" spec="3-φ + DC field If" dir="in" />
          <IoTag x={336} y={248} label="MECHANICAL OUTPUT" spec="constant Ns" dir="out" />
        </>
      )}
    </svg>
  )
}
