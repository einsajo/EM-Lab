import { Flow } from '../Flow'
import type { CircuitProps } from '../Flow'

/**
 * DC machine circuit: armature A1–A2, shunt field F1–F2, series field Y1–Y2.
 * variant: shunt | series | compound · mode: motor | generator (flips flow).
 */
export function DcCircuit({ variant = 'shunt', mode = 'motor' }: CircuitProps) {
  const gen = mode === 'generator'
  const showShunt = variant !== 'series'
  const showSeries = variant !== 'shunt'
  return (
    <svg viewBox="0 0 360 230" className="w-full text-neutral-300" role="img" aria-label="DC machine circuit">
      {/* DC rails */}
      <line x1="24" y1="36" x2="336" y2="36" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="200" x2="336" y2="200" stroke="currentColor" strokeWidth="1.5" />
      <text x="24" y="28" className="fill-neutral-500 font-mono text-[9px]">DC +</text>
      <text x="24" y="216" className="fill-neutral-500 font-mono text-[9px]">DC −</text>
      <text x="52" y="28" className="fill-accent font-mono text-[9px]">IL</text>

      {/* series field on the top rail */}
      {showSeries && (
        <g>
          <rect x="170" y="28" width="60" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="200" y="58" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">Y1–Y2</text>
        </g>
      )}

      {/* armature branch */}
      <line x1="120" y1="36" x2="120" y2="94" stroke="currentColor" strokeWidth="1.5" />
      <rect x="114" y="86" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="120" cy="118" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="120" y="123" textAnchor="middle" className="fill-neutral-200 font-mono text-[13px]">{gen ? 'G' : 'M'}</text>
      <line x1="120" y1="142" x2="120" y2="200" stroke="currentColor" strokeWidth="1.5" />
      <rect x="114" y="150" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="136" y="92" className="fill-neutral-500 font-mono text-[9px]">A1</text>
      <text x="136" y="160" className="fill-neutral-500 font-mono text-[9px]">A2</text>
      <text x="140" y="114" className="fill-accent font-mono text-[9px]">Ia</text>

      {/* shunt field branch */}
      {showShunt && (
        <g>
          <line x1="270" y1="36" x2="270" y2="96" stroke="currentColor" strokeWidth="1.5" />
          <rect x="258" y="96" width="24" height="44" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="270" y1="140" x2="270" y2="200" stroke="currentColor" strokeWidth="1.5" />
          <text x="244" y="122" className="fill-neutral-500 font-mono text-[8px]">F1–F2</text>
          <text x="282" y="112" className="fill-accent font-mono text-[9px]">If</text>
        </g>
      )}

      {/* current flow */}
      <g className="text-accent">
        <Flow path="M 24 36 L 336 36" reverse={gen} />
        <Flow path="M 24 200 L 336 200" reverse={!gen} dur={3} />
        <Flow path="M 120 36 L 120 200" reverse={gen} dots={2} />
        {showShunt && <Flow path="M 270 36 L 270 200" reverse={gen} dots={2} />}
      </g>

      {/* mode equation */}
      <text x="336" y="222" textAnchor="end" className="fill-accent font-mono text-[10px]">
        {gen ? 'Eg = V + Ia·Ra' : 'Eb = V − Ia·Ra'}
      </text>
    </svg>
  )
}
