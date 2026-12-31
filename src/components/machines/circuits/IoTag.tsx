interface IoTagProps {
  x: number
  y: number
  /** e.g. "ELECTRICAL INPUT" */
  label: string
  /** e.g. "DC supply · V·IL" */
  spec: string
  /** 'in' = arrow before the text (energy into the machine, left side);
   *  'out' = arrow after the text (energy out, right side). */
  dir: 'in' | 'out'
}

/**
 * Energy-flow marker rendered as a corner strip: small arrow + two-part
 * spec line naming the input/output form (electrical / mechanical).
 */
export function IoTag({ x, y, label, spec, dir }: IoTagProps) {
  if (dir === 'in') {
    return (
      <g>
        <line x1={x} y1={y} x2={x + 20} y2={y} stroke="currentColor" strokeWidth="1.5" className="text-neutral-400" />
        <path d={`M ${x + 20} ${y} l -6 -4 l 0 8 Z`} className="fill-neutral-300" />
        <text x={x + 26} y={y - 3} className="fill-neutral-500 font-mono text-[8px]">{label}</text>
        <text x={x + 26} y={y + 8} className="fill-neutral-300 font-mono text-[8px]">{spec}</text>
      </g>
    )
  }
  return (
    <g>
      <text x={x - 26} y={y - 3} textAnchor="end" className="fill-neutral-500 font-mono text-[8px]">{label}</text>
      <text x={x - 26} y={y + 8} textAnchor="end" className="fill-accent font-mono text-[8px]">{spec}</text>
      <line x1={x - 20} y1={y} x2={x} y2={y} stroke="currentColor" strokeWidth="1.5" className="text-accent" />
      <path d={`M ${x} ${y} l -6 -4 l 0 8 Z`} className="fill-accent" />
    </g>
  )
}

export interface CircuitProps {
  /** Pill selection inside multi-variant circuits (e.g. DC shunt/series/compound). */
  variant?: string
  /** Motor ↔ Generator (DC machines). */
  mode?: 'motor' | 'generator'
}
