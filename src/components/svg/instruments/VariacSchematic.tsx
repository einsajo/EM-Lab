import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

const CX = 170
const CY = 94

function pt(deg: number, r: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)]
}

/** exposed copper track ticks around the toroid, gap at bottom-left */
const TICKS: Array<[[number, number], [number, number]]> = []
for (let deg = -140; deg <= 150; deg += 14) {
  TICKS.push([pt(deg, 42), pt(deg, 58)])
}

/** Variac — badges: A input terminals · B variable output · C rotary knob & dial */
export function VariacSchematic({ active, onBadge }: SchematicProps) {
  const [wx, wy] = pt(45, 54)
  const [gx, gy] = pt(45, 15)
  const [d0x, d0y] = pt(-120, 66)
  const [d1x, d1y] = pt(120, 66)
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Variac schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx={CX} cy={CY} r="62" />
        <circle cx={CX} cy={CY} r="40" />
        {TICKS.map(([[x1, y1], [x2, y2]], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.2" />
        ))}
        {/* dial arc 0–270 */}
        <path d={`M ${d0x} ${d0y} A 66 66 0 0 1 ${d1x} ${d1y}`} strokeDasharray="2 4" />
        {/* wiper arm + carbon brush */}
        <line x1={CX} y1={CY} x2={wx} y2={wy} strokeWidth="2.5" />
        <circle cx={wx} cy={wy} r="5" />
        {/* knob */}
        <circle cx={CX} cy={CY} r="15" />
        <line x1={CX} y1={CY} x2={gx} y2={gy} strokeWidth="2.5" />
        {/* input terminals + wiring */}
        <rect x="76" y="176" width="12" height="9" />
        <rect x="108" y="176" width="12" height="9" />
        <path d="M 82 176 L 82 146 L 122 124" />
        <path d="M 114 176 L 114 150 L 138 140" />
        {/* output terminals + brush wiring */}
        <rect x="224" y="176" width="12" height="9" />
        <rect x="254" y="176" width="12" height="9" />
        <path d={`M ${wx} ${wy} L 244 62 L 244 176`} />
      </g>
      <text x="82" y="199" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">L</text>
      <text x="114" y="199" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">N</text>
      <text x="98" y="164" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">230V</text>
      <text x="230" y="199" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">O/P</text>
      <text x="260" y="199" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">COM</text>
      <text x="260" y="164" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">0–270V</text>
      <Badge at={[54, 180]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[292, 180]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[134, 66]} label="C" active={active === 'C'} onBadge={onBadge} />
    </svg>
  )
}
