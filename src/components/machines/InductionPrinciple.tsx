const NODES: Array<{ t: string; s: string }> = [
  { t: '3-φ SUPPLY', s: 'f = 50 Hz' },
  { t: 'STATOR FIELD', s: 'RMF rotates at Ns = 120f/P' },
  { t: 'FLUX CUTS ROTOR', s: 'shorted bars / via rings' },
  { t: 'EMF INDUCED', s: 'Faraday — rotor current flows' },
  { t: 'TORQUE', s: 'rotor follows: N = (1−s)·Ns' },
]

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0 text-neutral-600" aria-hidden="true">
      <path d="M6 3 L11 8 L6 13" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Induction machines Block 1: what "induction" means — the working
 * principle as a logical flow, plus the selected variant's note.
 */
export function InductionPrinciple({ variantNote }: { variantNote?: string }) {
  return (
    <div className="rounded-lg border border-line bg-panel p-4">
      <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
        WHAT &ldquo;INDUCTION&rdquo; MEANS
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-y-2">
        {NODES.map((node, i) => (
          <div key={node.t} className="flex items-center gap-2">
            {i > 0 && <Chevron />}
            <div className="rounded-md border border-line bg-bench px-2.5 py-2">
              <p className="font-mono text-[10px] font-semibold text-neutral-100">{node.t}</p>
              <p className="mt-0.5 font-mono text-[9px] text-neutral-500">{node.s}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[12.5px] leading-snug text-neutral-300">
        No wires reach the rotor — energy crosses the air gap by electromagnetic induction,
        the same physics as a transformer. Slip is what keeps induction alive: at N = Ns
        the rotor sees no changing flux and torque dies.
      </p>

      {variantNote && (
        <p className="mt-2 rounded border border-line bg-bench px-2.5 py-1.5 font-mono text-[10px] leading-snug text-accent">
          {variantNote}
        </p>
      )}
    </div>
  )
}
