import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

/** Tachometer — badges: A rubber cone tip · B optical sensor · C display/hold */
export function TachometerSchematic({ active, onBadge }: SchematicProps) {
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Tachometer schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* shaft with centre dimple + reflective tape */}
        <line x1="16" y1="78" x2="86" y2="78" strokeWidth="6" />
        <circle cx="86" cy="78" r="3" />
        <rect x="60" y="71" width="7" height="14" fill="currentColor" stroke="none" />
        {/* cone tip seated in the dimple */}
        <path d="M 86 78 L 128 66 L 128 90 Z" />
        {/* handheld body (horizontal) */}
        <rect x="128" y="44" width="150" height="70" rx="12" />
        {/* grip taper */}
        <path d="M 278 52 L 306 58 L 306 100 L 278 106" />
        {/* optical window + IR beam to tape */}
        <rect x="142" y="56" width="44" height="20" rx="3" />
        <circle cx="156" cy="66" r="6" />
        <line x1="156" y1="56" x2="72" y2="74" strokeDasharray="3 3" />
        {/* display */}
        <rect x="196" y="56" width="66" height="30" rx="3" />
        {/* hold button */}
        <circle cx="212" cy="98" r="6" />
        <circle cx="236" cy="98" r="6" opacity="0.5" />
      </g>
      <text x="229" y="76" textAnchor="middle" className="fill-neutral-400 font-mono text-[10px]">RPM</text>
      <text x="212" y="116" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">HOLD</text>
      <text x="48" y="62" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">TAPE</text>
      <Badge at={[96, 44]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[164, 36]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[262, 36]} label="C" active={active === 'C'} onBadge={onBadge} />
    </svg>
  )
}
