import { ScaleArc, Needle } from './meter'

/**
 * Range selection: 230 V AC on the 150V pin slams past FSD (amber
 * OVERRANGE); on the 300V pin the needle settles cleanly at 230 V.
 */
export function VoltmeterDemo() {
  return (
    <svg viewBox="0 0 320 180" className="w-full text-neutral-300" role="img" aria-label="Voltmeter range selection demo">
      <text x="12" y="16" className="fill-neutral-500 font-mono text-[8px]">SUPPLY 230 V AC</text>
      <ScaleArc cx={90} cy={120} r={48} labels={[
        { deg: -60, v: '0' }, { deg: 0, v: '150' }, { deg: 60, v: '300' },
      ]} />
      <g className="text-accent">
        <Needle cx={90} cy={120} len={40} animation="d-needle-volt 8s ease-in-out infinite" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="183" y="146" width="14" height="8" />
        <rect x="235" y="146" width="14" height="8" />
      </g>
      <text x="190" y="168" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">150V</text>
      <text x="242" y="168" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">300V</text>
      <circle
        cx="190" cy="146" r="4"
        className="fill-accent"
        style={{ animation: 'd-lead-volt 8s ease-in-out infinite' }}
      />
      <text
        x="170" y="52"
        className="fill-trap font-mono text-[13px] font-semibold"
        style={{ animation: 'd-flash-amber 8s linear infinite' }}
      >
        OVERRANGE
      </text>
      <text x="206" y="78" className="fill-accent font-mono text-[15px]" style={{ animation: 'd-read-b 8s linear infinite' }}>
        230 V
      </text>
    </svg>
  )
}
