import { SubTabRail } from '../components/layout/SubTabRail'
import { MACHINE_GROUPS } from '../data/groups'
import { EXPERIMENTS, GROUPED_EXPERIMENTS } from '../data/experiments'
import type { Experiment, MachineGroupId } from '../data/types'
import { ExperimentView } from './ExperimentView'
import { usePersistentState } from '../lib/persist'

/**
 * Experiments tab (default). Four machine-category sub-tabs; active
 * experiments open the 5-slot spread, the rest stay Phase 2 placeholders.
 */
export function ExperimentsPanel() {
  const [cat, setCat] = usePersistentState<MachineGroupId>('emlab.sub.experiments', 'dc-machines')
  const [selectedId, setSelectedId] = usePersistentState<string | null>('emlab.exp.active', null)
  const group = GROUPED_EXPERIMENTS.find((g) => g.groupId === cat)!
  const selected: Experiment | null =
    group.experiments.find((e) => e.id === selectedId && e.status === 'active') ?? null

  if (selected) {
    return (
      <ExperimentView
        key={selected.id}
        experiment={selected}
        siblings={group.experiments.filter((e) => e.status === 'active')}
        onBack={() => setSelectedId(null)}
        onSelect={(id) => {
          const target = EXPERIMENTS.find((item) => item.id === id && item.status === 'active')
          if (!target) return
          setCat(target.machineGroup)
          setSelectedId(target.id)
        }}
      />
    )
  }

  return (
    <div>
      <SubTabRail
        ariaLabel="Experiment categories"
        items={MACHINE_GROUPS.map((g) => ({ id: g.id, label: g.title }))}
        active={cat}
        onSelect={(id) => {
          setCat(id)
          setSelectedId(null)
        }}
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
          {group.experiments.map((exp) => {
            const active = exp.status === 'active'
            return (
              <li key={exp.id} className="border-b border-line/60 last:border-b-0">
                {active ? (
                  <button
                    type="button"
                    onClick={() => setSelectedId(exp.id)}
                    className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors duration-150 hover:bg-bench"
                  >
                    <span className="w-6 shrink-0 text-right font-mono text-[11px] text-neutral-600">
                      {exp.sNo}
                    </span>
                    <span className="flex-1 text-sm leading-snug text-neutral-100">{exp.title}</span>
                    <span className="shrink-0 rounded border border-accent px-1.5 py-0.5 font-mono text-[10px] text-accent">
                      OPEN →
                    </span>
                  </button>
                ) : (
                  <div className="flex items-center gap-3 px-4 py-2.5">
                    <span className="w-6 shrink-0 text-right font-mono text-[11px] text-neutral-600">
                      {exp.sNo}
                    </span>
                    <span className="flex-1 text-sm leading-snug text-neutral-400">{exp.title}</span>
                    <span className="shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">
                      PHASE 2
                    </span>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
