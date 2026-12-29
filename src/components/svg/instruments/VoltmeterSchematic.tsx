import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

const CX = 170
const CY = 138
const R = 72

function pt(deg: number, r: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)]
}

const TICK_ANGLES = [-60, -45, -30, -15, 0, 15, 30, 45, 60]
const SCALE_LABELS: Array<{ deg: number; v: string }> = [
  { deg: -60, v: '0' },
  { deg: -36, v: '30' },
  { deg: -12, v: '60' },
  { deg: 12, v: '90' },
  { deg: 36, v: '120' },
  { deg: 60, v: '150' },
]

/** Voltmeter (MC & MI) — badges: A COM · B 150V/300V pins · C scale · D zero-adjust */
export function VoltmeterSchematic({ active, onBadge }: SchematicProps) {
  const [ax, ay] = pt(-60, R)
  const [bx, by] = pt(60, R)
  const [nx, ny] = pt(30, 60)
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Voltmeter schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="70" y="26" width="200" height="128" rx="8" />
        <path d={`M ${ax} ${ay} A ${R} ${R} 0 0 1 ${bx} ${by}`} />
        {TICK_ANGLES.map((deg) => {
          const [x1, y1] = pt(deg, R)
          const [x2, y2] = pt(deg, R - 7)
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />
        })}
        <line x1={CX} y1={CY} x2={nx} y2={ny} strokeWidth="2" />
        <circle cx={CX} cy={CY} r="4" />
        {/* zero-adjust screw */}
        <circle cx="92" cy="138" r="5" />
        <line x1="89" y1="138" x2="95" y2="138" />
        {/* terminals */}
        <line x1="110" y1="154" x2="110" y2="160" />
        <line x1="170" y1="154" x2="170" y2="160" />
        <line x1="230" y1="154" x2="230" y2="160" />
        <rect x="104" y="160" width="12" height="8" />
        <rect x="164" y="160" width="12" height="8" />
        <rect x="224" y="160" width="12" height="8" />
      </g>
      <text x="170" y="109" textAnchor="middle" className="fill-neutral-400 font-mono text-[10px]">— ~</text>
      {SCALE_LABELS.map(({ deg, v }) => {
        const [x, y] = pt(deg, R - 16)
        return (
          <text key={v} x={x} y={y + 3} textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">
            {v}
          </text>
        )
      })}
      <text x="170" y="42" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">V</text>
      <text x="110" y="181" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">COM</text>
      <text x="170" y="181" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">150V</text>
      <text x="230" y="181" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">300V</text>
      <Badge at={[86, 176]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[256, 176]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[252, 52]} label="C" active={active === 'C'} onBadge={onBadge} />
      <Badge at={[64, 138]} label="D" active={active === 'D'} onBadge={onBadge} />
    </svg>
  )
}
