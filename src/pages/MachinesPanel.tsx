import { useState } from 'react'
import { SubTabRail } from '../components/layout/SubTabRail'
import { MACHINE_GROUPS } from '../data/groups'
import type { MachineGroupId } from '../data/types'

/**
 * Machines tab: four category sub-tabs as clean dark placeholders.
 * Interactive terminal boards + wiring traps ship in PR #3.
 */
export function MachinesPanel() {
  const [cat, setCat] = useState<MachineGroupId>('dc-machines')
  const group = MACHINE_GROUPS.find((g) => g.id === cat)!

  return (
    <div>
      <SubTabRail
        ariaLabel="Machine categories"
        items={MACHINE_GROUPS.map((g) => ({ id: g.id, label: g.title }))}
        active={cat}
        onSelect={setCat}
      />

      <section
        key={cat}
        className="animate-view-in mt-4 grid place-items-center rounded-lg border border-dashed border-line bg-panel p-10 text-center"
      >
        <p className="font-mono text-xs tracking-[0.2em] text-neutral-400">
          {group.title.toUpperCase()}
        </p>
        <p className="mt-2 text-sm text-neutral-500">
          Panel terminal boards + wiring traps
        </p>
        <span className="mt-4 rounded border border-line px-2 py-1 font-mono text-[10px] text-neutral-500">
          PR #3
        </span>
      </section>
    </div>
  )
}
