import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

/** Tachometer — badges: A rubber cone tip · B optical sensor · C display/hold */
export function TachometerSchematic({ active, onBadge }: SchematicProps) {
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Tachometer schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* shaft with centre dimple + reflective tape */}
        <line x1="30" y1="26" x2="140" y2="26" strokeWidth="5" />
        <circle cx="140" cy="26" r="2.5" />
        <rect x="112" y="20" width="6" height="12" fill="currentColor" stroke="none" />
        {/* cone tip */}
        <path d="M 140 26 L 168 17 L 168 35 Z" />
        {/* body */}
        <rect x="168" y="8" width="64" height="152" rx="10" />
        {/* optical window + IR beam */}
        <rect x="176" y="52" width="48" height="16" rx="2" />
        <circle cx="188" cy="60" r="5" />
        <line x1="188" y1="52" x2="124" y2="30" strokeDasharray="3 3" />
        {/* display */}
        <rect x="176" y="86" width="48" height="26" rx="2" />
        {/* hold button */}
        <circle cx="200" cy="130" r="7" />
      </g>
      <text x="200" y="102" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">RPM</text>
      <text x="200" y="152" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">HOLD</text>
      <text x="200" y="178" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">TACHO</text>
      <Badge at={[124, 48]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[244, 60]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[244, 99]} label="C" active={active === 'C'} onBadge={onBadge} />
    </svg>
  )
}
