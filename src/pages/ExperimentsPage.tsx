import { Spread } from '../components/layout/Spread'
import { SketchRule } from '../components/svg/SketchRule'
import { ExperimentIndex } from '../components/layout/ExperimentIndex'

/**
 * Experiments (spec_phase1 §2, index box 3).
 * Phase 1 ships the index only — every experiment spread is a Phase 2 build.
 */
export function ExperimentsPage() {
  return (
    <Spread
      pageLabel="Experiments"
      left={
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-4">
            <h2 className="-rotate-1 font-hand text-4xl font-bold text-ink sm:text-5xl">
              Experiments
            </h2>
            <span className="stamp mt-1 text-base">Phase 2</span>
          </div>
          <SketchRule className="mt-2 h-3 w-36 text-pencil" />

          <p className="mt-6 font-sans text-[15px] leading-7 text-ink-soft">
            Each of the 13 syllabus experiments gets a full record-book spread in Phase 2:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6 font-sans text-[14px] leading-7 text-ink-soft marker:text-pencil-soft">
            <li>Aim &amp; apparatus table</li>
            <li>Interactive pencil circuit diagram with tappable terminals</li>
            <li>Step-by-step bench procedure</li>
            <li>Observation tables &amp; the graph to plot</li>
            <li>Red-pen viva traps in the margin</li>
          </ul>

          <p className="mt-auto -rotate-1 pt-8 font-hand text-xl text-redpen">
            Pick an experiment from the index — the spread arrives in Phase 2.
          </p>
        </div>
      }
      right={
        <div>
          <h3 className="font-hand text-3xl font-semibold text-ink">Syllabus index</h3>
          <SketchRule className="mt-1 h-3 w-32 text-pencil" />
          <ExperimentIndex />
        </div>
      }
    />
  )
}
