import { useEffect, useRef, useState } from 'react'
import type { Experiment, ExperimentContent, ObsRow } from '../data/types'
import { EXPERIMENT_CONTENT } from '../data/experimentContent'
import { MACHINE_GROUPS } from '../data/groups'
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
  onSelect: (id: string) => void
}

/** One experiment's 5-slot spread with live observation tables. */
export function ExperimentView({ experiment, siblings, onBack, onSelect }: ExperimentViewProps) {
  const module = EXPERIMENT_CONTENT[experiment.id]
  const partIds = experiment.parts?.map((p) => p.id) ?? ['main']
  const [partId, setPartId] = useState(partIds[0])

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
  const hasInvalidData = partIds.some((pid) => rowsByPart[pid].hasInvalidRows)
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
            {prev && (
              <button
                type="button"
                aria-label={`Previous experiment: ${prev.title}`}
                onClick={() => onSelect(prev.id)}
                className={navChip}
              >
                ‹ {prev.sNo}
              </button>
            )}
            {next && (
              <button
                type="button"
                aria-label={`Next experiment: ${next.title}`}
                onClick={() => onSelect(next.id)}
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
          validationByIndex={part.validationByIndex}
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
              {hasInvalidData && (
                <p className="rounded-lg border border-rose-500/30 bg-rose-500/[0.06] px-3 py-2 font-mono text-[10px] leading-relaxed text-rose-200" role="alert">
                  Calculations paused — correct the highlighted table readings before using these results.
                </p>
              )}
              {calcGraph.calculations.items.map((item, i) => {
                const live = !hasInvalidData && item.compute ? item.compute(calcCtx) : null
                return (
                  <div key={i} className="rounded-lg border border-line bg-bench px-3 py-2">
                    <code className="block font-mono text-[12px] leading-snug text-neutral-100">{item.formula}</code>
                    {live && <p className="mt-0.5 font-mono text-[11px] text-accent">{live}</p>}
                  </div>
                )
              })}
              {part.completeRows.length === 0 && !hasInvalidData && (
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
              {hasInvalidData ? (
                <div className="grid min-h-40 place-items-center rounded-md border border-dashed border-rose-500/30 px-4">
                  <p className="text-center font-mono text-[10px] leading-relaxed text-rose-200">Graph paused while table readings contain errors. Correct the highlighted values to restore it.</p>
                </div>
              ) : ParamGraph ? (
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


    </div>
  )
}
