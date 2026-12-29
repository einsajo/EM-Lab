import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

/** AC star-delta starter — badges: A START (star) · B RUN (delta) · C 6-terminal block */
export function StarterAcSchematic({ active, onBadge }: SchematicProps) {
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Star-delta starter schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* changeover switch */}
        <circle cx="110" cy="56" r="4" />
        <circle cx="110" cy="96" r="4" />
        <line x1="110" y1="130" x2="110" y2="60" strokeWidth="2.5" />
        <circle cx="110" cy="130" r="4" />
        {/* star symbol */}
        <line x1="52" y1="44" x2="40" y2="32" />
        <line x1="52" y1="44" x2="64" y2="32" />
        <line x1="52" y1="44" x2="52" y2="62" />
        {/* delta symbol */}
        <path d="M 150 100 L 166 100 L 158 82 Z" />
        {/* 6-terminal block */}
        <rect x="196" y="32" width="110" height="96" rx="4" />
        <rect x="214" y="52" width="14" height="8" />
        <rect x="244" y="52" width="14" height="8" />
        <rect x="274" y="52" width="14" height="8" />
        <rect x="214" y="102" width="14" height="8" />
        <rect x="244" y="102" width="14" height="8" />
        <rect x="274" y="102" width="14" height="8" />
        {/* motor — single 3-lead trunk from the block */}
        <circle cx="251" cy="168" r="18" />
        <line x1="251" y1="128" x2="251" y2="150" />
        {/* switch to block wiring */}
        <line x1="110" y1="130" x2="110" y2="160" />
        <line x1="110" y1="160" x2="196" y2="160" />
      </g>
      <text x="52" y="24" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">Y</text>
      <text x="158" y="118" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">Δ</text>
      <text x="110" y="46" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">START</text>
      <text x="140" y="100" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">RUN</text>
      <text x="221" y="48" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">U1</text>
      <text x="251" y="48" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">V1</text>
      <text x="281" y="48" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">W1</text>
      <text x="221" y="122" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">W2</text>
      <text x="251" y="122" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">V2</text>
      <text x="281" y="122" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">U2</text>
      <text x="251" y="172" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">M 3~</text>
      <Badge at={[28, 44]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[182, 92]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[320, 40]} label="C" active={active === 'C'} onBadge={onBadge} />
    </svg>
  )
}
