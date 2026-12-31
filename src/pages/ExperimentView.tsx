import { useState } from 'react'
import type { Experiment, ExperimentContent, ObsRow } from '../data/types'
import { EXPERIMENT_CONTENT } from '../data/experimentContent'
import { SubTabRail } from '../components/layout/SubTabRail'
import { SpecsCard } from '../components/experiments/SpecsCard'
import { CircuitTable } from '../components/experiments/CircuitTable'
import { FlipSection } from '../components/experiments/FlipSection'
import { LiveGraph } from '../components/experiments/LiveGraph'
import { GRAPHS } from '../components/experiments/graphs'
import { useObservationRows } from '../lib/obsRows'

interface ExperimentViewProps {
  experiment: Experiment
  onBack: () => void
}

/** One experiment's 5-slot spread with live observation tables. */
export function ExperimentView({ experiment, onBack }: ExperimentViewProps) {
  const module = EXPERIMENT_CONTENT[experiment.id]
  const partIds = experiment.parts?.map((p) => p.id) ?? ['main']
  const [partId, setPartId] = useState(partIds[0])

  // Editable rows per part (each hook call is stable per experiment)
  const rowsByPart: Record<string, ReturnType<typeof useObservationRows>> = {}
  for (const pid of partIds) {
    const content = module.parts[pid]
    // eslint-disable-next-line react-hooks/rules-of-hooks
    rowsByPart[pid] = useObservationRows(`emlab.obs.${experiment.id}.${pid}`, content.table.rowCount, content.table.columns)
  }
  const allRows: Record<string, ObsRow[]> = {}
  for (const pid of partIds) allRows[pid] = rowsByPart[pid].completeRows

  const content: ExperimentContent = module.parts[partId]
  const part = rowsByPart[partId]
  const calcGraph = module.sharedCalcGraph ?? { calculations: content.calculations, graph: content.graph }
  const ReferenceGraph = GRAPHS[calcGraph.graph.id]
  const showParts = (experiment.parts?.length ?? 0) > 1
  const calcCtx = { rows: part.completeRows, allRows }

  return (
    <div className="animate-view-in mt-4 space-y-7">
      {/* header */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer font-mono text-[11px] text-neutral-400 transition-colors duration-150 hover:text-accent"
        >
          ‹ EXPERIMENTS
        </button>
        <h2 className="mt-1.5 text-lg font-semibold leading-snug text-neutral-100">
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
              {calcGraph.graph.live ? (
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
      </div>
    </div>
  )
}
