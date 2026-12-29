/**
 * Series vs potential divider: 2-terminal hookup cannot reach 0 V;
 * the 3-terminal divider sweeps 0 → Vsupply (required for the OCC test).
 */
export function RheostatDemo() {
  return (
    <svg viewBox="0 0 320 180" className="w-full text-neutral-300" role="img" aria-label="Rheostat series vs divider demo">
      {/* mode labels */}
      <text x="40" y="24" className="fill-accent font-mono text-[10px]" style={{ animation: 'd-mode-series 12s linear 1 forwards' }}>
        2-WIRE SERIES (A + C)
      </text>
      <text x="40" y="24" className="fill-accent font-mono text-[10px]" style={{ animation: 'd-mode-divider 12s linear 1 forwards' }} opacity="0">
        3-WIRE DIVIDER (A–B SUPPLY, A–C OUT)
      </text>

      {/* resistive track + wiper */}
      <line x1="40" y1="60" x2="280" y2="60" stroke="currentColor" strokeWidth="6" />
      <circle cx="40" cy="60" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="280" cy="60" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="40" y="80" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">A</text>
      <text x="280" y="80" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">B</text>
      <g style={{ animation: 'd-wiper 12s ease-in-out 1 forwards' }}>
        <line x1="60" y1="40" x2="60" y2="72" stroke="currentColor" strokeWidth="2" />
        <circle cx="60" cy="60" r="4" className="fill-accent" stroke="none" />
        <text x="60" y="34" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">C</text>
      </g>

      {/* output bars */}
      <text x="40" y="106" className="fill-neutral-500 font-mono text-[8px]">Vout</text>
      <rect x="40" y="112" width="240" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
      <g style={{ animation: 'd-mode-series 12s linear 1 forwards' }}>
        <rect
          x="40" y="112" width="240" height="10"
          className="fill-accent"
          style={{ transformBox: 'fill-box', transformOrigin: 'left', animation: 'd-bar-series 12s ease-in-out 1 forwards' }}
        />
        <text x="292" y="121" className="fill-trap font-mono text-[8px]">Vout ≠ 0</text>
      </g>
      <g style={{ animation: 'd-mode-divider 12s linear 1 forwards' }} opacity="0">
        <rect
          x="40" y="112" width="240" height="10"
          className="fill-accent"
          style={{ transformBox: 'fill-box', transformOrigin: 'left', animation: 'd-bar-divider 12s ease-in-out 1 forwards' }}
        />
        <text x="292" y="121" className="fill-accent font-mono text-[8px]">0 → Vs</text>
      </g>

      <text x="40" y="150" className="fill-neutral-500 font-mono text-[8px]">
        OCC test needs the full sweep from 0 V — divider hookup only
      </text>
    </svg>
  )
}
