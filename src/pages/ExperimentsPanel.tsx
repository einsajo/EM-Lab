import { SubTabRail } from '../components/layout/SubTabRail'
import { MACHINE_GROUPS } from '../data/groups'
import { GROUPED_EXPERIMENTS } from '../data/experiments'
import type { MachineGroupId } from '../data/types'
import { usePersistentState } from '../lib/persist'

/**
 * Experiments tab (default). Four machine-category sub-tabs; the selected
 * category opens its dropdown list of syllabus experiments (Phase 2).
 */
export function ExperimentsPanel() {
  const [cat, setCat] = usePersistentState<MachineGroupId>('emlab.sub.experiments', 'dc-machines')
  const group = GROUPED_EXPERIMENTS.find((g) => g.groupId === cat)!

  return (
    <div>
      <SubTabRail
        ariaLabel="Experiment categories"
        items={MACHINE_GROUPS.map((g) => ({ id: g.id, label: g.title }))}
        active={cat}
        onSelect={setCat}
      />

      <section key={cat} className="animate-view-in mt-4 overflow-hidden rounded-lg border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="font-mono text-[11px] tracking-[0.2em] text-neutral-400">
            {group.title.toUpperCase()}
          </span>
          <span className="font-mono text-[10px] text-neutral-600">
            {group.experiments.length} EXPERIMENTS
          </span>
        </div>
        <ul>
          {group.experiments.map((exp) => (
            <li
              key={exp.id}
              className="flex items-center gap-3 border-b border-line/60 px-4 py-2.5 last:border-b-0"
            >
              <span className="w-6 shrink-0 text-right font-mono text-[11px] text-neutral-600">
                {exp.sNo}
              </span>
              <span className="flex-1 text-sm leading-snug text-neutral-200">{exp.title}</span>
              <span className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">
                PHASE 2
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
