import { useEffect, useRef, useState } from 'react'
import type { Experiment, ExperimentContent, MachineGroupId, ObsRow } from '../data/types'
import { EXPERIMENT_CONTENT } from '../data/experimentContent'
import { MACHINE_GROUPS } from '../data/groups'
import { GROUPED_EXPERIMENTS } from '../data/experiments'
import { SubTabRail } from '../components/layout/SubTabRail'
import { SpecsCard } from '../components/experiments/SpecsCard'
import { CircuitTable } from '../components/experiments/CircuitTable'
import { FlipSection } from '../components/experiments/FlipSection'
import { LiveGraph } from '../components/experiments/LiveGraph'
import { GRAPHS, PARAM_GRAPHS } from '../components/experiments/graphs'
import { useObservationRows } from '../lib/obsRows'

interface ExperimentViewProps {
  experiment: Experiment
  /** Active experiments in the same machine group (for prev/next). */
  siblings: Experiment[]
  onBack: () => void
  onSelect: (id: string, groupId?: MachineGroupId) => void
}

/** One experiment's 5-slot spread with live observation tables. */
export function ExperimentView({ experiment, siblings, onBack, onSelect }: ExperimentViewProps) {
  const module = EXPERIMENT_CONTENT[experiment.id]
  const partIds = experiment.parts?.map((p) => p.id) ?? ['main']
  const [partId, setPartId] = useState(partIds[0])
  const [switcherOpen, setSwitcherOpen] = useState(false)

  // Fresh mount per experiment (panel keys by id) → start at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const idx = siblings.findIndex((e) => e.id === experiment.id)
  const prev = idx > 0 ? siblings[idx - 1] : null
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null
  const groupTitle = MACHINE_GROUPS.find((g) => g.id === experiment.machineGroup)?.title ?? ''

  const navChip =
    'cursor-pointer rounded border border-line px-2 py-1.5 font-mono text-[11px] text-neutral-300 transition-colors duration-150 hover:border-accent hover:text-accent'

  // Editable rows per part (each hook call is stable per experiment).
  // Cross-part rows (e.g. Part C's Ra feeding Swinburne's Wc) ride a ref
  // filled after render — fresh by the time any tab switch re-renders.
  const crossRef = useRef<Record<string, ObsRow[]>>({})
  const rowsByPart: Record<string, ReturnType<typeof useObservationRows>> = {}
  for (const pid of partIds) {
    const content = module.parts[pid]
    // eslint-disable-next-line react-hooks/rules-of-hooks
    rowsByPart[pid] = useObservationRows(`emlab.obs.${experiment.id}.${pid}`, content.table.rowCount, content.table.columns, crossRef.current)
  }
  const allRows: Record<string, ObsRow[]> = {}
  for (const pid of partIds) allRows[pid] = rowsByPart[pid].completeRows
  useEffect(() => {
    crossRef.current = allRows
  })

  const content: ExperimentContent = module.parts[partId]
  const part = rowsByPart[partId]
  const calcGraph = module.sharedCalcGraph ?? { calculations: content.calculations, graph: content.graph }
  const ReferenceGraph = GRAPHS[calcGraph.graph.id]
  const ParamGraph = calcGraph.graph.paramId ? PARAM_GRAPHS[calcGraph.graph.paramId] : undefined
  const showParts = (experiment.parts?.length ?? 0) > 1
  const calcCtx = { rows: part.completeRows, allRows }

  return (
    <div className="animate-view-in mt-4 space-y-7">
      {/* header */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={onBack} className={navChip}>
            ‹ ALL EXPERIMENTS
          </button>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setSwitcherOpen(true)} className={navChip} aria-label="Open experiment switcher">SWITCH EXPERIMENT⌄</button>
            {prev && (
              <button
                type="button"
                aria-label={`Previous experiment: ${prev.title}`}
                onClick={() => onSelect(prev.id, prev.machineGroup)}
                className={navChip}
              >
                ‹ {prev.sNo}
              </button>
            )}
            {next && (
              <button
                type="button"
                aria-label={`Next experiment: ${next.title}`}
                onClick={() => onSelect(next.id, next.machineGroup)}
                className={navChip}
              >
                {next.sNo} ›
              </button>
            )}
          </div>
        </div>
        <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-neutral-500">
          {groupTitle.toUpperCase()} · {idx + 1} OF {siblings.length}
        </p>
        <h2 className="mt-1 text-lg font-semibold leading-snug text-neutral-100">
          <span className="mr-2 font-mono text-sm text-neutral-500">{experiment.sNo}.</span>
          {experiment.title}
        </h2>
        {showParts && (
          <div className="mt-3">
            <SubTabRail
              ariaLabel="Experiment parts"
              items={experiment.parts!.map((p) => ({ id: p.id, label: p.label }))}
              active={partId}
              onSelect={setPartId}
            />
          </div>
        )}
      </div>

      <div key={partId} className="animate-view-in space-y-7">
        {/* Slot 1 — specs & limits */}
        <SpecsCard specs={content.specs} />

        {/* Slot 2 — circuit + live observation table */}
        <CircuitTable
          circuitId={content.circuitId}
          table={content.table}
          rows={part.rows}
          onCell={part.setCell}
          onAddRow={part.addRow}
          onReset={part.reset}
          completeRows={part.completeRows}
          computedByIndex={part.computedByIndex}
        />

        {/* Slot 3 — procedure */}
        <FlipSection
          tag="3 · PROCEDURE"
          bench={
            <ol className="space-y-2">
              {content.procedure.map((step, i) => (
                <li key={i} className="flex gap-2.5 text-[13px] leading-snug text-neutral-200">
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] text-accent">{i + 1}.</span>
                  {step.bench}
                </li>
              ))}
            </ol>
          }
          why={
            <ol className="space-y-2">
              {content.procedure.map((step, i) => (
                <li key={i} className="flex gap-2.5 text-[13px] leading-snug text-neutral-300">
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] text-neutral-500">{i + 1}.</span>
                  {step.why}
                </li>
              ))}
            </ol>
          }
        />

        {/* Slot 4 — calculations (live from entered readings) */}
        <FlipSection
          tag="4 · CALCULATIONS"
          bench={
            <div className="space-y-2">
              {calcGraph.calculations.items.map((item, i) => {
                const live = item.compute ? item.compute(calcCtx) : null
                return (
                  <div key={i} className="rounded-lg border border-line bg-bench px-3 py-2">
                    <code className="block font-mono text-[12px] leading-snug text-neutral-100">{item.formula}</code>
                    {live && <p className="mt-0.5 font-mono text-[11px] text-accent">{live}</p>}
                  </div>
                )
              })}
              {part.completeRows.length === 0 && (
                <p className="font-mono text-[10px] text-neutral-600">
                  Results appear here from your table readings.
                </p>
              )}
            </div>
          }
          why={
            <ul className="space-y-2">
              {calcGraph.calculations.why.map((line, i) => (
                <li key={i} className="flex gap-2.5 text-[13px] leading-snug text-neutral-300">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {line}
                </li>
              ))}
            </ul>
          }
        />

        {/* Slot 5 — graphs */}
        <FlipSection
          tag="5 · GRAPHS"
          bench={
            <div className="rounded-lg border border-line bg-panel p-3">
              <p className="mb-1 font-mono text-[10px] tracking-[0.15em] text-neutral-500">
                {calcGraph.graph.title.toUpperCase()}
              </p>
              {ParamGraph ? (
                <ParamGraph allRows={allRows} />
              ) : calcGraph.graph.live ? (
                <LiveGraph live={calcGraph.graph.live} rows={part.completeRows} />
              ) : (
                <>
                  {calcGraph.graph.liveNote && (
                    <p className="mb-2 font-mono text-[11px] text-accent">
                      {calcGraph.graph.liveNote(allRows) ?? 'Enter a reading in the table to evaluate with your values.'}
                    </p>
                  )}
                  {ReferenceGraph ? <ReferenceGraph /> : null}
                </>
              )}
            </div>
          }
          why={
            <ul className="space-y-2">
              {calcGraph.graph.why.map((line, i) => (
                <li key={i} className="flex gap-2.5 text-[13px] leading-snug text-neutral-300">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {line}
                </li>
              ))}
            </ul>
          }
        />

        {/* next experiment / back to list */}
        {next ? (
          <button
            type="button"
            onClick={() => onSelect(next.id)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-line bg-panel px-4 py-3 text-left transition-colors duration-150 hover:border-accent"
          >
            <span className="flex-1">
              <span className="block font-mono text-[10px] tracking-[0.2em] text-neutral-500">
                NEXT EXPERIMENT
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-neutral-100">
                {next.sNo}. {next.title}
              </span>
            </span>
            <span className="font-mono text-sm text-accent">›</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onBack}
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-line bg-panel px-4 py-3 text-left transition-colors duration-150 hover:border-accent"
          >
            <span className="flex-1">
              <span className="block font-mono text-[10px] tracking-[0.2em] text-neutral-500">
                LAST IN {groupTitle.toUpperCase()}
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-neutral-100">
                Back to all experiments
              </span>
            </span>
            <span className="font-mono text-sm text-accent">‹</span>
          </button>
        )}
      </div>

      {switcherOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="presentation" onClick={() => setSwitcherOpen(false)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Switch experiment"
            className="max-h-[82vh] w-full max-w-xl overflow-y-auto rounded-t-2xl border border-white/10 bg-[#0b0b0e] p-4 shadow-2xl sm:rounded-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-500">EXPERIMENT INDEX</p>
                <h3 className="mt-1 text-base font-semibold text-neutral-100">Switch experiment</h3>
              </div>
              <button type="button" onClick={() => setSwitcherOpen(false)} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-neutral-400 hover:text-white">Close</button>
            </div>
            <div className="space-y-4">
              {GROUPED_EXPERIMENTS.map((family) => (
                <div key={family.groupId}>
                  <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-neutral-500">{family.title.toUpperCase()}</p>
                  <div className="grid gap-1">
                    {family.experiments.filter((item) => item.status === 'active').map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => { onSelect(item.id, family.groupId); setSwitcherOpen(false) }}
                        className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${item.id === experiment.id ? 'border-cyan-400/35 bg-cyan-400/[0.06] text-neutral-100' : 'border-transparent text-neutral-400 hover:border-white/10 hover:bg-white/[0.035] hover:text-neutral-100'}`}
                      >
                        <span className="mt-0.5 font-mono text-[10px] text-cyan-300">{item.sNo}</span>
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
