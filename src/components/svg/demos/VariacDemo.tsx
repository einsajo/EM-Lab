import { ScaleArc, Needle } from './meter'

/**
 * Soft voltage ramp: the knob rotates SLOWLY while the output meter
 * follows. Caption is the bench rule — readings can jump suddenly.
 */
export function VariacDemo() {
  return (
    <svg viewBox="0 0 320 180" className="w-full text-neutral-300" role="img" aria-label="Variac slow ramp demo">
      {/* variac body */}
      <circle cx="80" cy="88" r="42" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="80" cy="88" r="26" fill="none" stroke="currentColor" strokeWidth="1" />
      {/* wiper arm, slow rotation */}
      <g
        style={{
          transformBox: 'view-box',
          transformOrigin: '80px 88px',
          animation: 'd-knob 12s ease-in-out 1 forwards',
        }}
      >
        <line x1="80" y1="88" x2="80" y2="52" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="80" cy="52" r="4" className="fill-accent" stroke="none" />
        <circle cx="80" cy="88" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </g>
      <text x="80" y="148" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">VARIAC</text>

      {/* output voltmeter */}
      <ScaleArc cx={220} cy={128} r={40} labels={[
        { deg: -60, v: '0' }, { deg: 0, v: '135' }, { deg: 60, v: '270' },
      ]} />
      <g className="text-accent">
        <Needle cx={220} cy={128} len={33} animation="d-vmeter 12s ease-in-out 1 forwards" />
      </g>
      <text x="220" y="172" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">OUTPUT V</text>

      <text x="160" y="166" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">
        rotate slowly while observing ammeter &amp; voltmeter —
      </text>
      <text x="160" y="176" textAnchor="middle" className="fill-neutral-400 font-mono text-[8px]">
        readings can jump suddenly
      </text>
    </svg>
  )
}
