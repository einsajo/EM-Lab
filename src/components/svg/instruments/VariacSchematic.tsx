import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

const CX = 170
const CY = 92

function pt(deg: number, r: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)]
}

/** winding ticks around the toroid, gap at the bottom (input side) */
const TICKS: Array<[[number, number], [number, number]]> = []
for (let deg = -150; deg <= 150; deg += 15) {
  TICKS.push([pt(deg, 40), pt(deg, 58)])
}

/** Variac — badges: A input terminals · B variable output · C rotary knob & dial */
export function VariacSchematic({ active, onBadge }: SchematicProps) {
  const [wx, wy] = pt(45, 52)
  const [gx, gy] = pt(45, 13)
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Variac schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx={CX} cy={CY} r="60" />
        <circle cx={CX} cy={CY} r="38" />
        {TICKS.map(([[x1, y1], [x2, y2]], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1" />
        ))}
        {/* wiper arm + brush */}
        <line x1={CX} y1={CY} x2={wx} y2={wy} strokeWidth="2" />
        <circle cx={wx} cy={wy} r="4" />
        {/* knob */}
        <circle cx={CX} cy={CY} r="13" />
        <line x1={CX} y1={CY} x2={gx} y2={gy} strokeWidth="2" />
        {/* input terminals + wiring */}
        <rect x="86" y="178" width="10" height="8" />
        <rect x="116" y="178" width="10" height="8" />
        <path d="M 91 178 L 91 148 L 124 128" />
        <path d="M 121 178 L 121 152 L 140 142" />
        {/* output terminals + brush wiring */}
        <rect x="222" y="178" width="10" height="8" />
        <rect x="250" y="178" width="10" height="8" />
        <path d={`M ${wx} ${wy} L 240 62 L 240 178`} />
      </g>
      <text x="91" y="200" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">L</text>
      <text x="121" y="200" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">N</text>
      <text x="106" y="166" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">230V</text>
      <text x="227" y="200" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">O/P</text>
      <text x="255" y="200" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">COM</text>
      <text x="255" y="166" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">0–270V</text>
      <Badge at={[62, 182]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[288, 182]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[136, 68]} label="C" active={active === 'C'} onBadge={onBadge} />
    </svg>
  )
}
