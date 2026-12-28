import { Spread } from '../components/layout/Spread'
import type { TabId } from '../components/layout/IndexTabs'
import { ExperimentIndex } from '../components/layout/ExperimentIndex'
import { SketchRule } from '../components/svg/SketchRule'
import { MachineDoodle } from '../components/svg/MachineDoodle'

interface IntroPageProps {
  onNavigate: (tab: TabId) => void
}

/**
 * Page 1 of the record book (spec_phase1 §2):
 * title, aim, and the clickable index boxes.
 */
export function IntroPage({ onNavigate }: IntroPageProps) {
  return (
    <Spread
      pageLabel="Page 1"
      left={
        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between">
            <p className="font-hand text-lg text-pencil-soft">
              Date: <span className="inline-block w-24 border-b border-pencil-soft/60" />
            </p>
            <span className="stamp rotate-[4deg] text-sm">Lab Record</span>
          </div>

          <h1 className="mt-8 -rotate-1 font-hand text-5xl font-bold leading-[1.05] text-ink sm:text-6xl">
            Electrical
            <br />
            Machines Lab
          </h1>
          <SketchRule className="mt-3 h-3 w-56 text-pencil" />

          <p className="mt-7 -rotate-1 font-hand text-2xl font-semibold text-redpen">Aim:</p>
          <p className="mt-1 max-w-md font-sans text-[15px] leading-7 text-ink-soft">
            To practically understand electrical machines, bench instruments, and lab experiments.
          </p>

          <div className="mt-auto pt-8">
            <MachineDoodle className="mx-auto w-52 text-pencil" />
            <p className="mt-1 text-center font-mono text-[11px] tracking-wide text-pencil-soft">
              A1·A2 armature — F1·F2 shunt field: the terminals you will live with
            </p>
            <p className="mt-4 rotate-1 text-center font-hand text-lg text-pencil-soft">
              60% lab &amp; viva · 40% practical intuition
            </p>
          </div>
        </div>
      }
      right={
        <div>
          <h2 className="font-hand text-4xl font-semibold text-ink">Index</h2>
          <SketchRule className="mt-1 h-3 w-24 text-pencil" />

          <nav className="mt-5 space-y-4">
            <IndexBox
              number="1"
              title="Instruments & Bench Gear"
              meta="7 items"
              blurb="Ammeter · Voltmeter · Wattmeter · Tachometer · Rheostat · Variac · Starters"
              onOpen={() => onNavigate('instruments')}
            />
            <IndexBox
              number="2"
              title="Machines Required"
              meta="4 groups"
              blurb="DC Machines · 1-Phase Transformer · Induction · Synchronous"
              onOpen={() => onNavigate('machines')}
            />

            {/* Index box 3 — the 13 experiments, grouped by machine type */}
            <div className="sketch-border bg-paper/60 px-4 py-3 shadow-sm">
              <button
                type="button"
                onClick={() => onNavigate('experiments')}
                className="flex w-full cursor-pointer items-start justify-between gap-3 text-left"
              >
                <span className="font-hand text-2xl font-semibold text-ink">
                  <span className="mr-2 font-mono text-sm text-pencil-soft">3.</span>
                  Experiments
                </span>
                <span className="shrink-0 pt-1 font-mono text-[11px] text-pencil-soft">13 experiments</span>
              </button>
              <ExperimentIndex onSelect={() => onNavigate('experiments')} />
            </div>
          </nav>
        </div>
      }
    />
  )
}

interface IndexBoxProps {
  number: string
  title: string
  meta: string
  blurb: string
  onOpen: () => void
}

function IndexBox({ number, title, meta, blurb, onOpen }: IndexBoxProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full cursor-pointer sketch-border bg-paper/60 px-4 py-3 text-left shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-paper hover:shadow-md"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="font-hand text-2xl font-semibold text-ink transition-colors duration-150 group-hover:text-redpen">
          <span className="mr-2 font-mono text-sm text-pencil-soft">{number}.</span>
          {title}
        </span>
        <span className="shrink-0 pt-1 font-mono text-[11px] text-pencil-soft">{meta}</span>
      </span>
      <span className="mt-1 block font-mono text-[11px] leading-5 text-pencil">{blurb}</span>
    </button>
  )
}
