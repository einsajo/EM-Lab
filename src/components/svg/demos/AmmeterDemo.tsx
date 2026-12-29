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
        <Needle cx={90} cy={120} len={40} animation="d-needle-amm 8s ease-in-out infinite" />
      </g>
      {/* range pins + moving lead */}
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="183" y="146" width="14" height="8" />
        <rect x="235" y="146" width="14" height="8" />
      </g>
      <text x="190" y="168" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">5A</text>
      <text x="242" y="168" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">10A</text>
      <circle
        cx="190" cy="146" r="4"
        className="fill-accent"
        style={{ animation: 'd-lead-amm 8s ease-in-out infinite' }}
      />
      {/* readouts */}
      <text x="206" y="52" className="fill-accent font-mono text-[15px]" style={{ animation: 'd-read-a 8s linear infinite' }}>
        3.2 A
      </text>
      <text x="176" y="52" className="fill-accent font-mono text-[15px]" style={{ animation: 'd-read-b 8s linear infinite' }}>
        3.2 × 2 = 6.4 A
      </text>
      <text x="206" y="72" className="fill-neutral-500 font-mono text-[8px]">5A: MF = 1 · 10A: MF = 2</text>
    </svg>
  )
}
