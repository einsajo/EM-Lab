import { Badge } from './Badge'
import type { SchematicProps } from './Badge'

/** AC star-delta starter — badges: A START (star) · B RUN (delta) · C 6-terminal block */
export function StarterAcSchematic({ active, onBadge }: SchematicProps) {
  return (
    <svg viewBox="0 0 340 210" className="w-full text-neutral-300" role="img" aria-label="Star-delta starter schematic">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* changeover switch: lever to START contact */}
        <circle cx="112" cy="52" r="5" />
        <circle cx="112" cy="94" r="5" />
        <line x1="112" y1="134" x2="112" y2="58" strokeWidth="2.5" />
        <circle cx="112" cy="134" r="5" />
        {/* star symbol */}
        <line x1="54" y1="44" x2="41" y2="31" />
        <line x1="54" y1="44" x2="67" y2="31" />
        <line x1="54" y1="44" x2="54" y2="63" />
        {/* delta symbol */}
        <path d="M 152 100 L 170 100 L 161 81 Z" />
        {/* 6-terminal block */}
        <rect x="196" y="32" width="112" height="100" rx="5" />
        <rect x="214" y="52" width="16" height="9" />
        <rect x="245" y="52" width="16" height="9" />
        <rect x="276" y="52" width="16" height="9" />
        <rect x="214" y="104" width="16" height="9" />
        <rect x="245" y="104" width="16" height="9" />
        <rect x="276" y="104" width="16" height="9" />
        {/* supply wires into switch */}
        <line x1="112" y1="134" x2="112" y2="164" />
        <line x1="112" y1="164" x2="196" y2="164" />
        {/* motor with single trunk */}
        <circle cx="252" cy="172" r="18" />
        <line x1="252" y1="132" x2="252" y2="154" />
      </g>
      <text x="54" y="22" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">Y</text>
      <text x="161" y="118" textAnchor="middle" className="fill-neutral-500 font-mono text-[9px]">Δ</text>
      <text x="112" y="42" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">START</text>
      <text x="140" y="98" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">RUN</text>
      <text x="222" y="47" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">U1</text>
      <text x="253" y="47" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">V1</text>
      <text x="284" y="47" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">W1</text>
      <text x="222" y="126" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">W2</text>
      <text x="253" y="126" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">V2</text>
      <text x="284" y="126" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">U2</text>
      <text x="252" y="176" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">M 3~</text>
      <Badge at={[26, 44]} label="A" active={active === 'A'} onBadge={onBadge} />
      <Badge at={[184, 90]} label="B" active={active === 'B'} onBadge={onBadge} />
      <Badge at={[322, 40]} label="C" active={active === 'C'} onBadge={onBadge} />
    </svg>
  )
}
