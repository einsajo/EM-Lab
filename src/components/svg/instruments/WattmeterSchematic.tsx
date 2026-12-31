import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

/** Wattmeter — badges: A M&L (CC) · B C&V (PC) · C M–C link · D CC range links · E nameplate PF */
export function WattmeterSchematic({ active, onBadge }: SchematicProps) {
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Wattmeter schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="56" y="44" width="228" height="124" rx="6" />
        {/* terminal posts M L C V */}
        <rect x="92" y="36" width="12" height="8" />
        <rect x="132" y="36" width="12" height="8" />
        <rect x="196" y="36" width="12" height="8" />
        <rect x="236" y="36" width="12" height="8" />
        {/* M–C shorting link */}
        <path d="M 98 36 L 98 28 L 202 28 L 202 36" />
        {/* current coil between M and L */}
        <line x1="98" y1="44" x2="98" y2="58" />
        <path d="M 98 58 a 8 8 0 0 1 16 0" />
        <path d="M 114 58 a 8 8 0 0 1 16 0" />
        <line x1="138" y1="58" x2="138" y2="44" />
        {/* CC range link pads + two configurations */}
        <rect x="86" y="76" width="10" height="6" />
        <rect x="104" y="76" width="10" height="6" />
        <rect x="122" y="76" width="10" height="6" />
        <rect x="140" y="76" width="10" height="6" />
        <line x1="91" y1="73" x2="109" y2="73" strokeWidth="2.5" />
        <line x1="91" y1="92" x2="109" y2="92" strokeWidth="2.5" />
        <line x1="127" y1="92" x2="145" y2="92" strokeWidth="2.5" />
        {/* pressure coil */}
        <circle cx="216" cy="66" r="14" />
        <line x1="202" y1="44" x2="202" y2="66" />
        <line x1="230" y1="66" x2="242" y2="66" />
        <line x1="242" y1="66" x2="242" y2="44" />
        {/* nameplate */}
        <rect x="196" y="106" width="64" height="42" rx="2" />
      </g>
      <text x="98" y="62" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]"> </text>
      <text x="98" y="22" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">M</text>
      <text x="138" y="22" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">L</text>
      <text x="202" y="22" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">C</text>
      <text x="242" y="22" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">V</text>
      <text x="116" y="68" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">CC</text>
      <text x="216" y="70" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">PC</text>
      <text x="98" y="103" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">SER 5A</text>
      <text x="136" y="103" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">PAR 10A</text>
      <text x="228" y="122" textAnchor="middle" className="fill-neutral-400 font-mono text-[9px]">LPF</text>
      <text x="228" y="136" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">cos φ 0.2</text>
      <Badge at={[72, 58]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[268, 58]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[170, 16]} label="C" active={active === 'C'} onBadge={onBadge} />
      <Badge at={[164, 84]} label="D" active={active === 'D'} onBadge={onBadge} />
      <Badge at={[276, 128]} label="E" active={active === 'E'} onBadge={onBadge} />
    </svg>
  )
}
