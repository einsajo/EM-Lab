import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

/** winding zigzag points across the tube */
function winding(): string {
  const pts: string[] = []
  let x = 52
  let up = true
  while (x <= 288) {
    pts.push(`${x},${up ? 102 : 120}`)
    x += 6
    up = !up
  }
  return pts.join(' ')
}

/** Rheostat — badges: A end A · B end B · C wiper · D rating plate */
export function RheostatSchematic({ active, onBadge }: SchematicProps) {
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Rheostat schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* tube + winding */}
        <rect x="44" y="96" width="252" height="30" rx="4" />
        <polyline points={winding()} strokeWidth="1.2" />
        {/* slider bar + wiper */}
        <line x1="48" y1="82" x2="292" y2="82" strokeWidth="3" />
        <rect x="128" y="74" width="14" height="10" />
        <line x1="135" y1="84" x2="135" y2="96" />
        <rect x="129" y="60" width="12" height="8" />
        <line x1="135" y1="68" x2="135" y2="74" />
        {/* end terminals */}
        <rect x="36" y="104" width="8" height="14" />
        <rect x="296" y="104" width="8" height="14" />
        {/* rating plate */}
        <rect x="216" y="150" width="80" height="30" rx="2" />
      </g>
      <text x="135" y="52" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">C</text>
      <text x="28" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">A</text>
      <text x="312" y="140" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">B</text>
      <text x="256" y="163" textAnchor="middle" className="fill-neutral-400 font-mono text-[9px]">Ω · A</text>
      <text x="256" y="175" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">RATING</text>
      <Badge at={[18, 111]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[324, 111]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[160, 64]} label="C" active={active === 'C'} onBadge={onBadge} />
      <Badge at={[312, 165]} label="D" active={active === 'D'} onBadge={onBadge} />
    </svg>
  )
}
