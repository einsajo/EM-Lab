/**
 * DC 3-point start sequence: handle sweeps studs 1 → RUN while Eb
 * builds and Ia stays capped; the NVC latches the handle at RUN.
 */
export function StarterDemo() {
  const PX = 70
  const PY = 140
  const R = 44
  const studs: Array<[number, number]> = []
  for (const deg of [-45, -22.5, 0, 22.5, 45]) {
    const a = (deg * Math.PI) / 180
    studs.push([PX + R * Math.sin(a), PY - R * Math.cos(a)])
  }
  return (
    <svg viewBox="0 0 320 180" className="w-full text-neutral-300" role="img" aria-label="DC starter sequence demo">
      {/* stud arc + handle */}
      {studs.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      ))}
      <g
        style={{
          transformBox: 'view-box',
          transformOrigin: `${PX}px ${PY}px`,
          animation: 'd-handle 12s ease-in-out 1 forwards',
        }}
      >
        <line x1={PX} y1={PY} x2={PX} y2={PY - R} stroke="currentColor" strokeWidth="2.5" />
      </g>
      <circle cx={PX} cy={PY} r="3.5" fill="currentColor" stroke="none" />
      <text x={PX - 52} y={PY + 4} className="fill-neutral-500 font-mono text-[8px]">1</text>
      <text x={PX + 48} y={PY - 34} className="fill-neutral-500 font-mono text-[8px]">RUN</text>

      {/* Eb bar */}
      <rect x="170" y="36" width="16" height="104" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect
        x="170" y="36" width="16" height="104"
        className="fill-accent"
        style={{ transformBox: 'fill-box', transformOrigin: 'bottom', animation: 'd-bar-eb 12s ease-in-out 1 forwards' }}
      />
      <text x="178" y="156" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">Eb</text>

      {/* Ia bar with limit line */}
      <rect x="214" y="36" width="16" height="104" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect
        x="214" y="36" width="16" height="104"
        className="fill-trap"
        style={{ transformBox: 'fill-box', transformOrigin: 'bottom', animation: 'd-bar-ia 12s ease-in-out 1 forwards' }}
      />
      <line x1="206" y1="67" x2="238" y2="67" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" className="text-trap" />
      <text x="222" y="156" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">Ia</text>
      <text x="246" y="70" className="fill-trap font-mono text-[7px]">limit</text>

      {/* NVC latch */}
      <circle cx="278" cy="52" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle
        cx="278" cy="52" r="16" fill="none" strokeWidth="1.5"
        className="stroke-accent"
        style={{ animation: 'd-nvc-glow 12s linear 1 forwards' }}
        opacity="0"
      />
      <text x="278" y="80" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">NVC</text>
      <text
        x="278" y="104" textAnchor="middle" className="fill-accent font-mono text-[8px]"
        style={{ animation: 'd-nvc-glow 12s linear 1 forwards' }} opacity="0"
      >
        LATCHED
      </text>
    </svg>
  )
}
