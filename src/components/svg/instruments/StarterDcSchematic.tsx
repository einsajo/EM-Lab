import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

const PX = 120
const PY = 168
const R = 62

function pt(deg: number, r: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [PX + r * Math.sin(a), PY - r * Math.cos(a)]
}

const STUD_ANGLES = [-45, -22.5, 0, 22.5, 45]

/** DC 3-pt/4-pt starter — badges: A L-F-A · B studs · C NVC · D OLR · E 4-pt branch */
export function StarterDcSchematic({ active, onBadge }: SchematicProps) {
  const [hx, hy] = pt(-10, R - 6)
  const [a0x, a0y] = pt(-50, R)
  const [a1x, a1y] = pt(50, R)
  const [rx, ry] = pt(45, R)
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="DC starter schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* stud arc */}
        <path d={`M ${a0x} ${a0y} A ${R} ${R} 0 0 1 ${a1x} ${a1y}`} strokeDasharray="2 4" />
        {STUD_ANGLES.map((deg) => {
          const [x, y] = pt(deg, R)
          return <circle key={deg} cx={x} cy={y} r="4" />
        })}
        {/* handle */}
        <line x1={PX} y1={PY} x2={hx} y2={hy} strokeWidth="2.5" />
        <circle cx={PX} cy={PY} r="4" />
        {/* last stud → OLR → A terminal */}
        <path d={`M ${rx} ${ry} L 208 118 L 208 96`} />
        <rect x="192" y="76" width="32" height="20" rx="2" />
        <line x1="208" y1="76" x2="208" y2="60" />
        <line x1="208" y1="60" x2="185" y2="60" />
        <line x1="185" y1="60" x2="185" y2="188" />
        {/* L terminal → pivot */}
        <line x1="65" y1="188" x2="65" y2="150" />
        <line x1="65" y1="150" x2="114" y2="164" />
        {/* F terminal → NVC */}
        <line x1="125" y1="188" x2="125" y2="120" />
        <line x1="125" y1="120" x2="230" y2="76" />
        <circle cx="245" cy="64" r="15" />
        {/* 3-pt: NVC top to L rail */}
        <path d="M 245 49 L 245 30 L 65 30 L 65 150" />
        {/* 4-pt branch (dashed): NVC straight across the supply */}
        <path d="M 258 56 L 292 44 L 292 196 L 70 196" strokeDasharray="4 4" />
        {/* terminals L F A */}
        <rect x="60" y="188" width="10" height="8" />
        <rect x="120" y="188" width="10" height="8" />
        <rect x="180" y="188" width="10" height="8" />
      </g>
      <text x="245" y="68" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">NVC</text>
      <text x="208" y="90" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">OLR</text>
      <text x="65" y="206" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">L</text>
      <text x="125" y="206" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">F</text>
      <text x="185" y="206" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">A</text>
      <Badge at={[34, 192]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[186, 142]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[276, 64]} label="C" active={active === 'C'} onBadge={onBadge} />
      <Badge at={[228, 86]} label="D" active={active === 'D'} onBadge={onBadge} />
      <Badge at={[292, 116]} label="E" active={active === 'E'} onBadge={onBadge} />
    </svg>
  )
}
