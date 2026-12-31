interface AxesProps {
  x: string
  y: string
  w?: number
  h?: number
  ox?: number
  oy?: number
}

/** Clean dark axes with mono X/Y labels. Plot area from (ox, oy). */
export function Axes({ x, y, w = 300, h = 170, ox = 36, oy = 18 }: AxesProps) {
  return (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} />
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} />
      <text x={ox + w} y={oy + h + 16} textAnchor="end" stroke="none" className="fill-neutral-500 font-mono text-[8px]">
        {x}
      </text>
      <text x={ox - 6} y={oy - 4} textAnchor="end" stroke="none" className="fill-neutral-500 font-mono text-[8px]">
        {y}
      </text>
    </g>
  )
}

/** Tiny landmark dot + label. */
export function Mark({ x, y, label, dy = -8 }: { x: number; y: number; label: string; dy?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="3" className="fill-accent" />
      <text x={x + 6} y={y + dy} className="fill-neutral-400 font-mono text-[7px]">{label}</text>
    </g>
  )
}
