import { useState } from 'react'
import { SubTabRail } from '../components/layout/SubTabRail'
import { MACHINE_GROUPS } from '../data/groups'
import { MACHINE_MODULES } from '../data/machines'
import type { MachineModule, MachineMode } from '../data/types'
import { CIRCUITS } from '../components/machines/circuits'
import {
  SpecStrip,
  PartsGrid,
  EquationsGrid,
  LossesChips,
  PreflightChecklist,
  TrapsBox,
} from '../components/machines/Blocks'
import { usePersistentState } from '../lib/persist'

/** Machines tab: 4-Block Workbench layout per machine family. */
export function MachinesPanel() {
  const [groupId, setGroupId] = usePersistentState('emlab.sub.machines', 'dc-machines')
  const group = MACHINE_MODULES.find((g) => g.id === groupId) ?? MACHINE_MODULES[0]

  return (
    <div>
      <SubTabRail
        ariaLabel="Machine categories"
        items={MACHINE_GROUPS.map((g) => ({ id: g.id, label: g.title }))}
        active={group.id}
        onSelect={setGroupId}
      />
      <MachineView key={group.id} group={group} />
    </div>
  )
}

function MachineView({ group }: { group: MachineModule }) {
  const [circuitId, setCircuitId] = useState(group.selector.options[0].id)
  const [mode, setMode] = useState<MachineMode>('motor')
  const [paused, setPaused] = useState(false)

  const circuit = group.circuits[circuitId]
  const Circuit = CIRCUITS[circuit.component]
  const withToggle = group.selector.kind === 'pills+mode-toggle'

  return (
    <div className="animate-view-in mt-4 space-y-5">
      {/* Block 1 — type selector + animated circuit + spec strip */}
      <section>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
            1 · TYPE + CIRCUIT
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="cursor-pointer rounded border border-line px-2 py-0.5 font-mono text-[10px] text-neutral-400 transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            {paused ? 'PLAY' : 'PAUSE'}
          </button>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <SubTabRail
            ariaLabel={`${group.title} types`}
            items={group.selector.options}
            active={circuitId}
            onSelect={setCircuitId}
          />
          {withToggle && (
            <div className="ml-auto flex rounded-md border border-line" role="group" aria-label="Motor or generator">
              {(['motor', 'generator'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={`cursor-pointer px-3 py-1.5 font-mono text-[11px] capitalize transition-colors duration-150 ${
                    mode === m ? 'bg-accent font-semibold text-bench' : 'text-neutral-400 hover:text-neutral-200'
                  } ${m === 'motor' ? 'rounded-l-md' : 'rounded-r-md'}`}
                >
                  {m === 'motor' ? 'Motor' : 'Gen'}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`mt-3 rounded-lg border border-line bg-panel p-3 ${paused ? 'demo-paused' : ''}`}>
          <Circuit variant={circuitId} mode={mode} />
        </div>

        <SpecStrip spec={circuit.spec} />
      </section>

      {/* Block 2 — core parts */}
      <section>
        <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-neutral-500">2 · CORE PARTS</p>
        <PartsGrid parts={group.parts} />
      </section>

      {/* Block 3 — key equations */}
      <section>
        <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-neutral-500">3 · KEY EQUATIONS</p>
        <EquationsGrid equations={group.equations} mode={mode} />
      </section>

      {/* Block 4 — losses, pre-flight, lab traps */}
      <section className="space-y-4">
        <div>
          <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-neutral-500">4 · LOSSES</p>
          <LossesChips losses={group.losses} />
        </div>
        <PreflightChecklist groupId={group.id} items={group.preflight} />
        <TrapsBox traps={group.traps} />
      </section>
    </div>
  )
}
