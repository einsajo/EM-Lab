import type { CSSProperties } from 'react'

/** point on a dial at angle `deg` from vertical (clockwise +) and radius r */
export function dialPt(cx: number, cy: number, deg: number, r: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)]
}

interface ScaleArcProps {
  cx: number
  cy: number
  r: number
  /** scale labels with their dial angles */
  labels: Array<{ deg: number; v: string }>
}

/** Meter scale: arc + 9 ticks + labels. Angles from vertical, clockwise +. */
export function ScaleArc({ cx, cy, r, labels }: ScaleArcProps) {
  const [ax, ay] = dialPt(cx, cy, -60, r)
  const [bx, by] = dialPt(cx, cy, 60, r)
  const ticks: number[] = []
  for (let d = -60; d <= 60; d += 15) ticks.push(d)
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d={`M ${ax} ${ay} A ${r} ${r} 0 0 1 ${bx} ${by}`} />
      {ticks.map((deg) => {
        const [x1, y1] = dialPt(cx, cy, deg, r)
        const [x2, y2] = dialPt(cx, cy, deg, r - 6)
        return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />
      })}
      {labels.map(({ deg, v }) => {
        const [x, y] = dialPt(cx, cy, deg, r - 14)
        return (
          <text key={v} x={x} y={y + 3} textAnchor="middle" stroke="none" className="fill-neutral-500 font-mono text-[7px]">
            {v}
          </text>
        )
      })}
    </g>
  )
}

interface NeedleProps {
  cx: number
  cy: number
  len: number
  /** static angle, or CSS animation name driving rotate() */
  angle?: number
  animation?: string
  className?: string
}

/** Meter needle pivoting exactly at (cx, cy). */
export function Needle({ cx, cy, len, angle, animation, className }: NeedleProps) {
  const style: CSSProperties = {
    transformBox: 'view-box',
    transformOrigin: `${cx}px ${cy}px`,
    ...(animation ? { animation } : {}),
  }
  const [nx, ny] = dialPt(cx, cy, angle ?? 0, len)
  return (
    <g style={style} className={className}>
      <line x1={cx} y1={cy} x2={angle === undefined ? cx : nx} y2={angle === undefined ? cy - len : ny} stroke="currentColor" strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="3" fill="currentColor" stroke="none" />
    </g>
  )
}
