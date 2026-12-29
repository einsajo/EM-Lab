/**
 * Contact pickup discipline: off-axis tip slips (erratic RPM) →
 * tip seats coaxially into the shaft-centre dimple → locks at 1500 RPM.
 */
export function TachometerDemo() {
  return (
    <svg viewBox="0 0 320 180" className="w-full text-neutral-300" role="img" aria-label="Tachometer coaxial seating demo">
      {/* shaft with centre dimple */}
      <line x1="10" y1="60" x2="70" y2="60" stroke="currentColor" strokeWidth="6" />
      <circle cx="70" cy="60" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />

      {/* tachometer unit: wobbles off-axis, then seats coaxially */}
      <g
        style={{
          transformBox: 'view-box',
          transformOrigin: '70px 60px',
          animation: 'd-tacho-wobble 12s ease-in-out 1 forwards',
        }}
      >
        <path d="M 70 60 L 110 46 L 110 74 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="110" y="34" width="48" height="60" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="116" y="42" width="36" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <text x="134" y="52" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">RPM</text>
      </g>

      {/* readouts */}
      <text x="92" y="130" className="fill-trap font-mono text-[10px]" style={{ animation: 'd-rpm-erratic 12s linear 1 forwards' }}>
        <tspan style={{ animation: 'd-flicker 0.7s linear infinite' }}>1280…1535…ERR</tspan>
      </text>
      <text x="92" y="130" className="fill-accent font-mono text-[14px]" style={{ animation: 'd-rpm-steady 12s linear 1 forwards' }} opacity="0">
        1500 RPM
      </text>
      <text x="196" y="130" className="fill-accent font-mono text-[8px]" style={{ animation: 'd-rpm-steady 12s linear 1 forwards' }} opacity="0">
        COAXIAL · LOCKED
      </text>
      <text x="10" y="168" className="fill-neutral-500 font-mono text-[8px]">
        seat the cone tip in the shaft-centre dimple
      </text>
    </svg>
  )
}
