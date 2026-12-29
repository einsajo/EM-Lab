import { COVER_OBJECTIVES } from '../data/cover'
import type { CoverObjective } from '../data/cover'
import type { SectionId } from '../data/types'

interface CoverPageProps {
  /** Flip into the Workbench — optionally deep-linking a section. */
  onFlip: (section?: SectionId) => void
}

const ACCENTS: Record<CoverObjective['accent'], { tag: string; border: string; hover: string }> = {
  lab: {
    tag: 'text-cyan-800',
    border: 'border-cyan-800/40',
    hover: 'hover:border-cyan-800 hover:bg-cyan-800/5',
  },
  placement: {
    tag: 'text-amber-800',
    border: 'border-amber-800/40',
    hover: 'hover:border-amber-800 hover:bg-amber-800/5',
  },
}

/**
 * Cover: yellowish aged record paper (unruled, no margins).
 * Front desk + marketing face: objectives route lab students to
 * Experiments and placement prep to Machines. Tap the Flip button —
 * or anywhere — to enter the Workbench.
 */
export function CoverPage({ onFlip }: CoverPageProps) {
  return (
    <div
      onClick={() => onFlip()}
      className="animate-view-in cover-paper relative flex min-h-screen cursor-pointer flex-col items-center justify-center px-6 py-16 text-cream-ink"
    >
      <div className="cover-vignette pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative w-full max-w-2xl text-center">
        <p className="font-mono text-[10px] tracking-[0.35em] text-neutral-600 sm:text-[11px]">
          B.TECH · EE / EEE / ECE
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Electrical Machines Lab
        </h1>
        <p className="mt-3 font-mono text-sm tracking-[0.5em] text-neutral-700 sm:text-base">
          HELPER
        </p>
        <div className="mx-auto mt-5 h-px w-24 bg-cream-ink/30" />

        {/* Objectives — the front desk */}
        <div className="mt-9 grid gap-3 text-left sm:grid-cols-2">
          {COVER_OBJECTIVES.map((obj) => {
            const accent = ACCENTS[obj.accent]
            return (
              <button
                key={obj.tag}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onFlip(obj.target)
                }}
                className={`group cursor-pointer rounded-lg border ${accent.border} bg-white/25 p-4 text-left backdrop-blur-[1px] transition-all duration-150 ${accent.hover} hover:-translate-y-0.5 hover:shadow-md`}
              >
                <p className={`font-mono text-[10px] font-semibold tracking-[0.25em] ${accent.tag}`}>
                  {obj.tag}
                </p>
                <p className="mt-1.5 text-[15px] font-semibold leading-snug">{obj.title}</p>
                <ul className="mt-2 space-y-1">
                  {obj.points.map((point) => (
                    <li key={point} className="flex gap-2 text-[12.5px] leading-snug text-neutral-700">
                      <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${accent.tag.replace('text-', 'bg-')}`} />
                      {point}
                    </li>
                  ))}
                </ul>
                <span className={`mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium ${accent.tag}`}>
                  {obj.cta}
                  <svg width="13" height="10" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M1 6 H13 M9 1.5 L13.5 6 L9 10.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative mt-10 flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={() => onFlip()}
          className="cursor-pointer rounded-full border border-cream-ink/70 px-7 py-2.5 font-mono text-sm tracking-wide transition-colors duration-150 hover:bg-cream-ink hover:text-cream"
        >
          <span className="inline-flex items-center gap-2">
            Flip
            <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M1 6 H13 M9 1.5 L13.5 6 L9 10.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
        <p className="font-mono text-[10px] tracking-[0.15em] text-neutral-500">
          TAP ANYWHERE TO ENTER THE WORKBENCH
        </p>
      </div>
    </div>
  )
}
