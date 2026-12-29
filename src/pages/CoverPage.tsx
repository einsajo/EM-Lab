import { COVER_OBJECTIVES } from '../data/cover'
import type { CoverObjective } from '../data/cover'
import type { SectionId } from '../data/types'

interface CoverPageProps {
  /** Flip into the Workbench — optionally deep-linking a section. */
  onFlip: (section?: SectionId) => void
  /** True while the cover plays its flip-out animation. */
  leaving: boolean
  /** Fires when the flip-out animation completes. */
  onFlipOutEnd: (e: React.AnimationEvent) => void
}

const ACCENTS: Record<CoverObjective['accent'], { tag: string; border: string; hover: string; dot: string }> = {
  lab: {
    tag: 'text-cyan-800',
    border: 'border-cyan-800/40',
    hover: 'hover:border-cyan-800 hover:bg-cyan-800/5',
    dot: 'bg-cyan-800',
  },
  placement: {
    tag: 'text-amber-800',
    border: 'border-amber-800/40',
    hover: 'hover:border-amber-800 hover:bg-amber-800/5',
    dot: 'bg-amber-800',
  },
}

/**
 * Cover: yellowish aged record paper (unruled, no margins).
 * Front desk + marketing face: objectives route lab students to
 * Experiments and placement-interview prep to Machines.
 * A tap anywhere enters the Workbench.
 */
export function CoverPage({ onFlip, leaving, onFlipOutEnd }: CoverPageProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Enter the workbench"
      onClick={() => onFlip()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onFlip()
      }}
      onAnimationEnd={onFlipOutEnd}
      className={`cover-paper relative flex min-h-screen cursor-pointer flex-col items-center justify-center px-6 py-16 text-cream-ink focus:outline-none ${
        leaving ? 'animate-flip-out' : 'animate-flip-in'
      }`}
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
        <div className="mt-9 grid gap-3 sm:grid-cols-2">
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
                <p className={`font-mono text-[11px] font-semibold tracking-[0.22em] ${accent.tag}`}>
                  {obj.tag}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {obj.points.map((point) => (
                    <li key={point} className="flex gap-2 text-[12.5px] leading-snug text-neutral-700">
                      <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${accent.dot}`} />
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

      <p className="absolute bottom-9 left-1/2 -translate-x-1/2 animate-pulse whitespace-nowrap font-mono text-[10px] tracking-[0.18em] text-neutral-500">
        TAP ANYWHERE TO ENTER THE WORKBENCH
      </p>
    </div>
  )
}
