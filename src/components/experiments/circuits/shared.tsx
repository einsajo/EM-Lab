import type { ComponentType } from 'react'

export interface CircuitProps {
  activeMeter: string | null
  playing: boolean
  onMeter: (id: string) => void
}

export type ExperimentCircuit = ComponentType<CircuitProps>

/** Current-flow dots along a path, shown only while playing. */
export function FlowDots({ path, dur = 3, dots = 3 }: { path: string; dur?: number; dots?: number }) {
  return (
    <>
      {Array.from({ length: dots }, (_, i) => (
        <circle
          key={i}
          r="3"
          fill="currentColor"
          style={{
            offsetPath: `path('${path}')`,
            animation: `d-flow ${dur}s linear infinite`,
            animationDelay: `${(-i * dur) / dots}s`,
          }}
        />
      ))}
    </>
  )
}

/** Machine circle (motor M / generator G). */
export function Machine({ cx, cy, letter }: { cx: number; cy: number; letter: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x={cx} y={cy + 5} textAnchor="middle" className="fill-neutral-200 font-mono text-[13px]">
        {letter}
      </text>
    </g>
  )
}

/** Transformer icon: core with two coil sides. */
export function TxIcon({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <rect x={cx - 30} y={cy - 36} width="60" height="72" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x={cx - 18} y={cy - 24} width="36" height="48" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {[cy - 16, cy, cy + 16].map((y) => (
        <path key={`l${y}`} d={`M ${cx - 30} ${y} q -10 6 0 12`} fill="none" stroke="currentColor" strokeWidth="2" />
      ))}
      {[cy - 20, cy - 10, cy, cy + 10, cy + 20].map((y) => (
        <path key={`r${y}`} d={`M ${cx + 30} ${y} q 10 6 0 12`} fill="none" stroke="currentColor" strokeWidth="1.2" />
      ))}
    </g>
  )
}

/** Variac box with arrow. */
export function Variac({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1={x - 10} y1={y + 10} x2={x + 10} y2={y - 10} stroke="currentColor" strokeWidth="1.5" />
      <path d={`M ${x + 10} ${y - 10} l -8 0 l 2 6 Z`} fill="currentColor" />
      <text x={x} y={y + 30} textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">VARIAC</text>
    </g>
  )
}
