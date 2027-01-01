import { IoTag } from './IoTag'
import type { CircuitProps } from './IoTag'

/**
 * DC machine circuit: armature A1–A2, shunt field F1–F2, series field Y1–Y2.
 * variant: shunt | series | compound · mode: motor | generator (flips I/O tags).
 */
export function DcCircuit({ variant = 'shunt', mode = 'motor' }: CircuitProps) {
  const gen = mode === 'generator'
  const showShunt = variant !== 'series'
  const showSeries = variant !== 'shunt'
  return (
    <svg viewBox="0 0 360 258" className="mx-auto block h-auto w-full min-w-[520px] max-w-[680px] text-neutral-100 [shape-rendering:geometricPrecision]" role="img" aria-label="DC machine circuit">
      {/* energy-flow strips */}
      {gen ? (
        <IoTag x={24} y={14} label="MECHANICAL INPUT" spec="prime mover · T·ω" dir="in" />
      ) : (
        <IoTag x={24} y={14} label="ELECTRICAL INPUT" spec="DC supply · V·IL" dir="in" />
      )}
      <text x="336" y="18" textAnchor="end" className="fill-accent font-mono text-[10px]">
        {gen ? 'Eg = V + Ia·Ra' : 'Eb = V − Ia·Ra'}
      </text>
      {gen ? (
        <IoTag x={336} y={248} label="ELECTRICAL OUTPUT" spec="V·IL → load" dir="out" />
      ) : (
        <IoTag x={336} y={248} label="MECHANICAL OUTPUT" spec="shaft · T·ω" dir="out" />
      )}

      {/* DC rails */}
      <line x1="24" y1="52" x2="336" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="216" x2="336" y2="216" stroke="currentColor" strokeWidth="1.5" />
      <text x="24" y="44" className="fill-neutral-400 font-mono text-[9px]">DC +</text>
      <text x="24" y="232" className="fill-neutral-400 font-mono text-[9px]">DC −</text>
      <text x="52" y="44" className="fill-accent font-mono text-[9px]">IL</text>

      {/* series field on the top rail */}
      {showSeries && (
        <g>
          <rect x="170" y="44" width="60" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="200" y="74" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">Y1–Y2</text>
        </g>
      )}

      {/* armature branch */}
      <line x1="120" y1="52" x2="120" y2="110" stroke="currentColor" strokeWidth="1.5" />
      <rect x="114" y="102" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="120" cy="134" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="120" y="139" textAnchor="middle" className="fill-neutral-200 font-mono text-[13px]">{gen ? 'G' : 'M'}</text>
      <line x1="120" y1="158" x2="120" y2="216" stroke="currentColor" strokeWidth="1.5" />
      <rect x="114" y="166" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="136" y="108" className="fill-neutral-400 font-mono text-[9px]">A1</text>
      <text x="136" y="176" className="fill-neutral-400 font-mono text-[9px]">A2</text>
      <text x="148" y="124" className="fill-accent font-mono text-[9px]">Ia</text>

      {/* shunt field branch */}
      {showShunt && (
        <g>
          <line x1="270" y1="52" x2="270" y2="112" stroke="currentColor" strokeWidth="1.5" />
          <rect x="258" y="112" width="24" height="44" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="270" y1="156" x2="270" y2="216" stroke="currentColor" strokeWidth="1.5" />
          <text x="244" y="138" className="fill-neutral-400 font-mono text-[8px]">F1–F2</text>
          <text x="282" y="128" className="fill-accent font-mono text-[9px]">If</text>
        </g>
      )}
    </svg>
  )
}
