import { ScaleArc, Needle } from './meter'

/**
 * Multiplying factor from the nameplate: 250 V tap, LPF 0.2, FSD 250 W.
 * Series 5A link → MF = 1 → needle at 80 = 80 W;
 * parallel 10A link → MF = 2 → same needle reads 160 W.
 */
export function WattmeterDemo() {
  return (
    <svg viewBox="0 0 320 180" className="w-full text-neutral-300" role="img" aria-label="Wattmeter multiplying factor demo">
      <text x="160" y="16" textAnchor="middle" className="fill-neutral-400 font-mono text-[9px]">
        MF = (Vrange × Irange × cos φ) / FSD
      </text>
      <text x="160" y="30" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">
        250 V · LPF 0.2 · FSD 250 W
      </text>

      {/* CC link configurations */}
      <g style={{ animation: 'd-link-series 12s linear 1 forwards' }}>
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="30" y="56" width="10" height="6" />
          <rect x="48" y="56" width="10" height="6" />
          <rect x="66" y="56" width="10" height="6" />
          <rect x="84" y="56" width="10" height="6" />
          <line x1="49" y1="53" x2="75" y2="53" strokeWidth="2.5" />
        </g>
        <text x="62" y="80" textAnchor="middle" className="fill-accent font-mono text-[9px]">SERIES 5A</text>
        <text x="62" y="94" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">MF = 1</text>
      </g>
      <g style={{ animation: 'd-link-parallel 12s linear 1 forwards' }} opacity="0">
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="30" y="56" width="10" height="6" />
          <rect x="48" y="56" width="10" height="6" />
          <rect x="66" y="56" width="10" height="6" />
          <rect x="84" y="56" width="10" height="6" />
          <line x1="31" y1="53" x2="57" y2="53" strokeWidth="2.5" />
          <line x1="67" y1="53" x2="93" y2="53" strokeWidth="2.5" />
        </g>
        <text x="62" y="80" textAnchor="middle" className="fill-accent font-mono text-[9px]">PARALLEL 10A</text>
        <text x="62" y="94" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">MF = 2</text>
      </g>

      {/* meter held at 80 on the 250 W scale */}
      <ScaleArc cx={230} cy={126} r={42} labels={[
        { deg: -60, v: '0' }, { deg: 0, v: '125' }, { deg: 60, v: '250' },
      ]} />
      <g className="text-accent">
        <Needle cx={230} cy={126} len={35} angle={-22} />
      </g>
      <text x="230" y="172" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">needle: 80 W</text>

      <text x="42" y="128" className="fill-accent font-mono text-[12px]" style={{ animation: 'd-read-a 12s linear 1 forwards' }}>
        80 × 1 = 80 W
      </text>
      <text x="42" y="128" className="fill-accent font-mono text-[12px]" style={{ animation: 'd-read-c 12s linear 1 forwards' }} opacity="0">
        80 × 2 = 160 W
      </text>
    </svg>
  )
}
