import { ScaleArc, Needle } from './meter'

/**
 * Dual-range multiplying factor: lead on 5A pin reads 3.2 A direct;
 * same lead moved to the 10A pin reads 3.2 × 2 = 6.4 A.
 */
export function AmmeterDemo() {
  return (
    <svg viewBox="0 0 320 180" className="w-full text-neutral-300" role="img" aria-label="Ammeter dual-range demo">
      <ScaleArc cx={90} cy={120} r={48} labels={[
        { deg: -60, v: '0' }, { deg: -20, v: '1.7' }, { deg: 20, v: '3.3' }, { deg: 60, v: '5' },
      ]} />
      <g className="text-accent">
        <Needle cx={90} cy={120} len={40} animation="d-needle-amm 12s ease-in-out 1 forwards" />
      </g>
      {/* range pins + moving lead */}
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="183" y="146" width="14" height="8" />
        <rect x="235" y="146" width="14" height="8" />
      </g>
      <text x="190" y="168" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">5A</text>
      <text x="242" y="168" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">10A</text>
      {/* banana plug on the test lead — seats into the range jack */}
      <g style={{ animation: 'd-lead-amm 12s ease-in-out 1 forwards' }}>
        <line x1="190" y1="116" x2="190" y2="128" stroke="currentColor" strokeWidth="2.5" />
        <rect x="184" y="128" width="12" height="12" rx="2" className="fill-accent" />
        <rect x="184" y="133" width="12" height="2.5" className="fill-bench" />
        <rect x="188" y="140" width="4" height="6" className="fill-accent" />
      </g>
      {/* readouts */}
      <text x="206" y="52" className="fill-accent font-mono text-[15px]" style={{ animation: 'd-read-a 12s linear 1 forwards' }}>
        3.2 A
      </text>
      <text x="176" y="52" className="fill-accent font-mono text-[15px]" style={{ animation: 'd-read-b 12s linear 1 forwards' }}>
        3.2 × 2 = 6.4 A
      </text>
      <text x="206" y="72" className="fill-neutral-500 font-mono text-[8px]">5A: MF = 1 · 10A: MF = 2</text>
    </svg>
  )
}
