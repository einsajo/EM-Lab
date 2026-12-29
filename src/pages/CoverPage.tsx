interface CoverPageProps {
  onFlip: () => void
}

/**
 * Cover: clean, unruled cream record paper. No margins, no ruling.
 * Centered title + sub-heading, Flip → button into the Workbench.
 */
export function CoverPage({ onFlip }: CoverPageProps) {
  return (
    <div className="animate-view-in relative flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-cream-ink">
      <div className="text-center">
        <p className="font-mono text-[10px] tracking-[0.35em] text-neutral-500 sm:text-[11px]">
          B.TECH · EE / EEE / ECE
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Electrical Machines Lab
        </h1>
        <p className="mt-3 font-mono text-sm tracking-[0.5em] text-neutral-600 sm:text-base">
          HELPER
        </p>
        <p className="mt-8 font-mono text-[10px] tracking-[0.2em] text-neutral-500 sm:text-[11px]">
          INSTRUMENTS · MACHINES · EXPERIMENTS
        </p>
      </div>

      <button
        type="button"
        onClick={onFlip}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer rounded-full border border-cream-ink/70 px-7 py-2.5 font-mono text-sm tracking-wide transition-colors duration-150 hover:bg-cream-ink hover:text-cream"
      >
        <span className="inline-flex items-center gap-2">
          Flip
          <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M1 6 H13 M9 1.5 L13.5 6 L9 10.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </div>
  )
}
