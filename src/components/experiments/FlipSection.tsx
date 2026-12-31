import { useState } from 'react'
import type { ReactNode } from 'react'

interface FlipSectionProps {
  tag: string
  bench: ReactNode
  why: ReactNode
}

/**
 * Slots 3/4/5 shell: BENCH | WHY? flip pill with smooth auto-height
 * (grid-template-rows 0fr/1fr — no clipping on mobile).
 */
export function FlipSection({ tag, bench, why }: FlipSectionProps) {
  const [flipped, setFlipped] = useState(false)
  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">{tag}</p>
        <div className="flex rounded-md border border-line" role="group" aria-label="Flip between bench and why">
          {(['BENCH', 'WHY?'] as const).map((side, i) => {
            const active = (i === 1) === flipped
            return (
              <button
                key={side}
                type="button"
                aria-pressed={active}
                onClick={() => setFlipped(i === 1)}
                className={`cursor-pointer px-3 py-1 font-mono text-[10px] transition-colors duration-150 ${
                  active ? 'bg-accent font-semibold text-bench' : 'text-neutral-400 hover:text-neutral-200'
                } ${i === 0 ? 'rounded-l-md' : 'rounded-r-md'}`}
              >
                {side}
              </button>
            )
          })}
        </div>
      </div>

      <div
        className="grid transition-[grid-template-rows] duration-200 ease-out"
        style={{ gridTemplateRows: flipped ? '0fr' : '1fr' }}
      >
        <div className="overflow-hidden">{bench}</div>
      </div>
      <div
        className="grid transition-[grid-template-rows] duration-200 ease-out"
        style={{ gridTemplateRows: flipped ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">{why}</div>
      </div>
    </section>
  )
}
