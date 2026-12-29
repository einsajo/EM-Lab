import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

/** winding zigzag across the tube */
function winding(x0: number, x1: number, top: number, bottom: number): string {
  const pts: string[] = []
  let x = x0
  let up = true
  while (x <= x1) {
    pts.push(`${x},${up ? top : bottom}`)
    x += 7
    up = !up
  }
  return pts.join(' ')
}

/** Rheostat — badges: A end A · B end B · C wiper · D rating plate */
export function RheostatSchematic({ active, onBadge }: SchematicProps) {
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Rheostat schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* ceramic tube + winding */}
        <rect x="44" y="96" width="252" height="34" rx="6" />
        <polyline points={winding(56, 284, 104, 122)} strokeWidth="1.3" />
        {/* slider bar + wiper block */}
        <line x1="48" y1="80" x2="292" y2="80" strokeWidth="3.5" />
        <rect x="146" y="68" width="18" height="14" rx="2" />
        <line x1="155" y1="82" x2="155" y2="98" strokeWidth="2.5" />
        <circle cx="155" cy="101" r="3" />
        <rect x="148" y="52" width="14" height="9" />
        <line x1="155" y1="61" x2="155" y2="68" />
        {/* end terminals */}
        <rect x="34" y="104" width="10" height="18" rx="2" />
        <rect x="296" y="104" width="10" height="18" rx="2" />
        {/* rating plate */}
        <rect x="216" y="152" width="80" height="32" rx="2" />
      </g>
      <text x="155" y="44" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">C</text>
      <text x="26" y="142" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">A</text>
      <text x="314" y="142" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">B</text>
      <text x="256" y="166" textAnchor="middle" className="fill-neutral-400 font-mono text-[9px]">Ω · A</text>
      <text x="256" y="178" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">RATING</text>
      <text x="170" y="146" textAnchor="middle" className="fill-neutral-600 font-mono text-[8px]">slide to vary R</text>
      <Badge at={[16, 113]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[326, 113]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[186, 59]} label="C" active={active === 'C'} onBadge={onBadge} />
      <Badge at={[312, 168]} label="D" active={active === 'D'} onBadge={onBadge} />
    </svg>
  )
}
