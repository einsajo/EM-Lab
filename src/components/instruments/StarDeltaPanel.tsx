/** Star-delta starter: control-circuit ladder + logical working explanation. */

function NoContact({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="currentColor" strokeWidth="1.5">
      <line x1={x + 2} y1={y + 6} x2={x + 7} y2={y - 6} />
      <line x1={x + 9} y1={y + 6} x2={x + 14} y2={y - 6} />
    </g>
  )
}

function NcContact({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="currentColor" strokeWidth="1.5">
      <line x1={x + 2} y1={y + 6} x2={x + 7} y2={y - 6} />
      <line x1={x + 9} y1={y + 6} x2={x + 14} y2={y - 6} />
      <line x1={x + 1} y1={y + 8} x2={x + 15} y2={y - 8} />
    </g>
  )
}

function Coil({ x, y, id, role }: { x: number; y: number; id: string; role: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x={x} y={y + 22} textAnchor="middle" className="fill-accent font-mono text-[9px]">{id}</text>
      <text x={x} y={y + 33} textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">{role}</text>
    </g>
  )
}

function StarDeltaLadder() {
  return (
    <svg viewBox="0 0 360 244" className="w-full text-neutral-300" role="img" aria-label="Star-delta starter control ladder diagram">
      {/* supply rails */}
      <line x1="36" y1="14" x2="36" y2="228" stroke="currentColor" strokeWidth="2" />
      <line x1="330" y1="14" x2="330" y2="228" stroke="currentColor" strokeWidth="2" />
      <text x="36" y="10" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">L</text>
      <text x="330" y="10" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">N</text>

      {/* RUNG 1 — STOP · START · K1 (main), K1 seal-in over START */}
      <line x1="36" y1="52" x2="66" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <NcContact x={66} y={52} />
      <line x1="82" y1="52" x2="108" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <NoContact x={108} y={52} />
      <line x1="124" y1="52" x2="300" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 100 52 L 100 34 L 108 34 M 124 34 L 140 34 L 140 52" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <NoContact x={108} y={34} />
      <Coil x={300} y={52} id="K1" role="MAIN" />
      <text x="74" y="68" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">STOP</text>
      <text x="116" y="68" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">START</text>
      <text x="142" y="28" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">K1</text>

      {/* RUNG 2 — K1 NO · timer coil */}
      <line x1="36" y1="96" x2="66" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <NoContact x={66} y={96} />
      <line x1="82" y1="96" x2="300" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <Coil x={300} y={96} id="T" role="TIMER" />
      <text x="74" y="112" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">K1</text>

      {/* RUNG 3 — K1 NO · T NC · K2 NC · K3 (star) */}
      <line x1="36" y1="140" x2="66" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <NoContact x={66} y={140} />
      <line x1="82" y1="140" x2="108" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <NcContact x={108} y={140} />
      <line x1="124" y1="140" x2="150" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <NcContact x={150} y={140} />
      <line x1="166" y1="140" x2="300" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <Coil x={300} y={140} id="K3" role="STAR (Y)" />
      <text x="74" y="156" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">K1</text>
      <text x="116" y="156" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">T</text>
      <text x="158" y="156" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">K2</text>

      {/* RUNG 4 — K1 NO · T NO · K3 NC · K2 (delta) */}
      <line x1="36" y1="184" x2="66" y2="184" stroke="currentColor" strokeWidth="1.5" />
      <NoContact x={66} y={184} />
      <line x1="82" y1="184" x2="108" y2="184" stroke="currentColor" strokeWidth="1.5" />
      <NoContact x={108} y={184} />
      <line x1="124" y1="184" x2="150" y2="184" stroke="currentColor" strokeWidth="1.5" />
      <NcContact x={150} y={184} />
      <line x1="166" y1="184" x2="300" y2="184" stroke="currentColor" strokeWidth="1.5" />
      <Coil x={300} y={184} id="K2" role="DELTA Δ" />
      <text x="74" y="200" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">K1</text>
      <text x="116" y="200" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">T</text>
      <text x="158" y="200" textAnchor="middle" className="fill-neutral-500 font-mono text-[7px]">K3</text>

      {/* wire to rails */}
      <line x1="300" y1="41" x2="300" y2="195" stroke="none" />
      <line x1="311" y1="52" x2="330" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <line x1="311" y1="96" x2="330" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <line x1="311" y1="140" x2="330" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="311" y1="184" x2="330" y2="184" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

const STEPS: string[] = [
  'START pressed → K1 (main) energizes and seals in through its own NO contact.',
  'Timer T starts. K3 (star) is ON — windings in star, so starting current ≈ 1/3 of DOL.',
  'After the set time, the T NC contact opens → K3 drops out; T NO closes.',
  'K2 (delta) energizes — windings switch to delta: full line voltage, full torque.',
  'K2 NC and K3 NC interlocks make star and delta mutually exclusive — both ON together would short the phases.',
]

/**
 * AC Star-Delta variant: single ladder-logic panel with the logical
 * working sequence and usecase (replaces the A/B/C slot layout).
 */
export function StarDeltaPanel() {
  return (
    <section className="mt-3 overflow-hidden rounded-lg border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
        <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
          AC STAR-DELTA · CONTROL LADDER
        </span>
        <span className="font-mono text-[10px] text-neutral-600">
          K1 MAIN · K2 DELTA · K3 STAR · T TIMER
        </span>
      </div>
      <div className="grid gap-4 p-4 lg:grid-cols-2">
        <StarDeltaLadder />
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">HOW IT RUNS</p>
          <ol className="mt-2 space-y-2">
            {STEPS.map((step, i) => (
              <li key={i} className="flex gap-2.5 text-[13px] leading-snug text-neutral-300">
                <span className="mt-0.5 font-mono text-[10px] text-accent">{i + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded border border-line bg-bench px-3 py-2 font-mono text-[11px] leading-snug text-neutral-400">
            USE: above ~5 HP, where DOL starting current (6–8 × rated) would dip the supply.
          </p>
        </div>
      </div>
    </section>
  )
}
