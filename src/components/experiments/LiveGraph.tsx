import type { GraphDef, ObsRow } from '../../data/types'

interface LiveGraphProps {
  live: NonNullable<GraphDef['live']>
  rows: ObsRow[]
}

const W = 340
const H = 210
const OX = 44
const OY = 18
const PW = W - OX - 14
const PH = H - OY - 30

/** Nice round tick step (1/2/2.5/5/10 × 10^n). */
export function tickStep(range: number, target = 5): number {
  const raw = range / target
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (raw <= m * mag) return m * mag
  }
  return 10 * mag
}

export function niceNum(v: number): string {
  const abs = Math.abs(v)
  if (abs >= 1000) return String(Math.round(v))
  if (abs >= 100) return v.toFixed(0)
  if (abs >= 10) return v.toFixed(1)
  return v.toFixed(2).replace(/\.?0+$/, '')
}

export interface Scale {
  min: number
  max: number
  ticks: number[]
}

export function makeScale(values: number[]): Scale {
  if (values.length === 0) return { min: 0, max: 1, ticks: [] }
  let min = Math.min(...values)
  let max = Math.max(...values)
  if (min === max) {
    min -= Math.abs(min * 0.1) || 1
    max += Math.abs(max * 0.1) || 1
  }
  const step = tickStep(max - min)
  min = Math.floor(min / step) * step
  max = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let v = min; v <= max + step / 2; v += step) ticks.push(v)
  return { min, max, ticks }
}

function Panel({
  rows,
  x,
  xLabel,
  series,
  offsetY,
}: {
  rows: ObsRow[]
  x: string
  xLabel: string
  series: Array<{ key: string; label: string }>
  offsetY: number
}) {
  const xs = rows.map((r) => r[x])
  const ys = rows.flatMap((r) => series.map((s) => r[s.key]))
  const sx = makeScale(xs)
  const sy = makeScale(ys)
  const px = (v: number) => OX + ((v - sx.min) / (sx.max - sx.min)) * PW
  const py = (v: number) => offsetY + OY + PH - ((v - sy.min) / (sy.max - sy.min)) * PH

  return (
    <g>
      {/* gridlines */}
      {sy.ticks.map((t) => (
        <line key={t} x1={OX} y1={py(t)} x2={W - 14} y2={py(t)} stroke="currentColor" strokeWidth="0.5" className="text-line" />
      ))}
      {sx.ticks.map((t) => (
        <line key={t} x1={px(t)} y1={offsetY + OY} x2={px(t)} y2={offsetY + OY + PH} stroke="currentColor" strokeWidth="0.5" className="text-line" />
      ))}
      {/* axes */}
      <line x1={OX} y1={offsetY + OY} x2={OX} y2={offsetY + OY + PH} stroke="currentColor" strokeWidth="1.2" />
      <line x1={OX} y1={offsetY + OY + PH} x2={W - 14} y2={offsetY + OY + PH} stroke="currentColor" strokeWidth="1.2" />
      {sy.ticks.map((t) => (
        <text key={t} x={OX - 6} y={py(t) + 3} textAnchor="end" className="fill-neutral-500 font-mono text-[8px]">
          {niceNum(t)}
        </text>
      ))}
      {sx.ticks.map((t) => (
        <text key={t} x={px(t)} y={offsetY + OY + PH + 14} textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">
          {niceNum(t)}
        </text>
      ))}
      <text x={W - 14} y={offsetY + OY + PH + 25} textAnchor="end" className="fill-neutral-400 font-mono text-[8px]">
        {xLabel}
      </text>

      {series.map((s, si) => {
        const pts = rows
          .filter((r) => r[s.key] !== undefined)
          .sort((a, b) => a[x] - b[x])
          .map((r) => [px(r[x]), py(r[s.key])] as const)
        const accent = si === 0
        return (
          <g key={s.key} className={accent ? 'text-accent' : 'text-neutral-300'}>
            {pts.length > 1 && (
              <polyline
                points={pts.map(([a, b]) => `${a},${b}`).join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={accent ? 'none' : '5 4'}
              />
            )}
            {pts.map(([a, b], i) => (
              <circle key={i} cx={a} cy={b} r="3.5" fill="currentColor" />
            ))}
            <text x={W - 16} y={offsetY + OY + PH - 8 - si * 11} textAnchor="end" className="font-mono text-[8px] fill-current">
              {s.label}
            </text>
          </g>
        )
      })}
    </g>
  )
}

/**
 * Slot 5 live plot: the student's own readings, auto-scaled.
 * Empty state invites entries; reference graphs stay for single-point tests.
 */
export function LiveGraph({ live, rows }: LiveGraphProps) {
  if (rows.length === 0) {
    return (
      <div className="grid h-40 place-items-center rounded-md border border-dashed border-line">
        <p className="px-4 text-center font-mono text-[10px] leading-relaxed text-neutral-500">
          Enter readings in the table above —
          <br />
          your points plot here live.
        </p>
      </div>
    )
  }
  const totalH = live.length * H
  return (
    <svg viewBox={`0 0 ${W} ${totalH}`} className="w-full text-neutral-300" role="img" aria-label="Live plot from entered readings">
      {live.map((panel, i) => (
        <Panel key={i} rows={rows} x={panel.x} xLabel={panel.xLabel} series={panel.series} offsetY={i * H} />
      ))}
    </svg>
  )
}
