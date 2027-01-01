import type { ObsRow } from '../../../data/types'
import { makeScale, niceNum } from '../LiveGraph'

const W = 340
const H = 200
const OX = 46
const OY = 16
const PW = W - OX - 14
const PH = H - OY - 30

interface Series {
  label: string
  accent: boolean
  pts: Array<[number, number]>
}

function Panel({ xLabel, xVals, series, offsetY, zeroLine }: {
  xLabel: string
  xVals: { min: number; max: number }
  series: Series[]
  offsetY: number
  zeroLine?: boolean
}) {
  const sx = makeScale([xVals.min, xVals.max])
  const sy = makeScale(series.flatMap((s) => s.pts.map((p) => p[1])))
  const px = (v: number) => OX + ((v - sx.min) / (sx.max - sx.min)) * PW
  const py = (v: number) => offsetY + OY + PH - ((v - sy.min) / (sy.max - sy.min)) * PH
  return (
    <g>
      {sy.ticks.map((t) => (
        <line key={t} x1={OX} y1={py(t)} x2={W - 14} y2={py(t)} stroke="currentColor" strokeWidth="0.5" className="text-line" />
      ))}
      {zeroLine && sy.min < 0 && sy.max > 0 && (
        <line x1={OX} y1={py(0)} x2={W - 14} y2={py(0)} stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" className="text-neutral-400" />
      )}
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
      {series.map((s, si) => (
        <g key={s.label} className={s.accent ? 'text-accent' : 'text-neutral-300'}>
          <polyline
            points={s.pts.map(([a, b]) => `${px(a)},${py(b)}`).join(' ')}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={s.accent ? 'none' : '5 4'}
          />
          <text x={W - 16} y={offsetY + OY + 10 + si * 11} textAnchor="end" className="font-mono text-[8px] fill-current">
            {s.label}
          </text>
        </g>
      ))}
    </g>
  )
}

/**
 * TF-1 predetermined curves, computed from the student's OC + SC readings:
 * %Reg vs power factor at full load (lag + lead) and %η vs output at 0.8 PF.
 */
export function TfPredetermined({ allRows }: { allRows: Record<string, ObsRow[]> }) {
  const o = allRows.oc?.[0]
  const s = allRows.sc?.[0]
  if (!o || !s) {
    return (
      <div className="grid h-40 place-items-center rounded-md border border-dashed border-line">
        <p className="px-4 text-center font-mono text-[10px] leading-relaxed text-neutral-500">
          Enter one OC and one SC reading —
          <br />
          the regulation and efficiency curves compute from them.
        </p>
      </div>
    )
  }

  // constants from the two tests (referred to LV side, K = 2)
  const z02 = s.vsc / s.isc
  const r02 = s.wsc / (s.isc * s.isc)
  const x02 = Math.sqrt(Math.max(z02 * z02 - r02 * r02, 0))
  const r01 = r02 / 4
  const x01 = x02 / 4
  const V1 = 115
  const I1 = 26.1
  const wo = o.wo
  const wcu = s.wsc

  // %Reg at full load for pf 0.2 → 1.0, lag (+) and lead (−)
  const pfs: number[] = []
  for (let p = 0.2; p <= 1.0001; p += 0.05) pfs.push(p)
  const reg = (pf: number, lead: boolean) =>
    ((I1 * (r01 * pf + (lead ? -1 : 1) * x01 * Math.sqrt(Math.max(1 - pf * pf, 0)))) / V1) * 100

  // %η at 0.8 PF for load fraction 0 → 1.5
  const xs: number[] = []
  for (let x = 0; x <= 1.5001; x += 0.05) xs.push(x)
  const eta = (x: number) => {
    const out = x * 3000 * 0.8
    return (out / (out + wo + x * x * wcu)) * 100
  }

  return (
    <svg viewBox={`0 0 ${W} ${H * 2}`} className="w-full text-neutral-300" role="img" aria-label="Predetermined regulation and efficiency curves">
      <Panel
        xLabel="cos φ"
        xVals={{ min: 0.2, max: 1 }}
        offsetY={0}
        zeroLine
        series={[
          { label: '%Reg lag', accent: true, pts: pfs.map((p) => [p, reg(p, false)]) },
          { label: '%Reg lead', accent: false, pts: pfs.map((p) => [p, reg(p, true)]) },
        ]}
      />
      <Panel
        xLabel="Output (W)"
        xVals={{ min: 0, max: 4500 }}
        offsetY={H}
        series={[
          { label: '%η at 0.8 PF', accent: true, pts: xs.map((x) => [x * 3000, eta(x)]) },
        ]}
      />
    </svg>
  )
}
