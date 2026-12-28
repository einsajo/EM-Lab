import { GROUPED_EXPERIMENTS } from '../../data/experiments'

interface ExperimentIndexProps {
  /** Called when a placeholder row is tapped (e.g. jump to the Experiments tab). */
  onSelect?: () => void
}

/**
 * The 13 syllabus experiments grouped by machine type (spec_phase1 §2).
 * Every row is a clickable placeholder stamped "Phase 2" until the
 * experiment spreads ship.
 */
export function ExperimentIndex({ onSelect }: ExperimentIndexProps) {
  return (
    <div>
      {GROUPED_EXPERIMENTS.map((group) => (
        <section key={group.groupId} className="mt-4 first:mt-2">
          <h3 className="font-hand text-xl font-semibold text-redpen">{group.title}</h3>
          <ol className="mt-1 space-y-1">
            {group.experiments.map((exp) => {
              const row = (
                <>
                  <span className="w-6 shrink-0 pt-0.5 text-right font-mono text-[11px] text-pencil-soft">
                    {exp.sNo}.
                  </span>
                  <span className="flex-1 font-sans text-[13px] leading-6 text-ink-soft">
                    {exp.title}
                  </span>
                  <span className="stamp shrink-0 rotate-[-3deg] px-1 py-0 text-[10px]">
                    Phase 2
                  </span>
                </>
              )
              return (
                <li key={exp.id}>
                  {onSelect ? (
                    <button
                      type="button"
                      onClick={onSelect}
                      className="flex w-full cursor-pointer items-start gap-2 rounded px-1 text-left transition-colors duration-150 hover:bg-paper-edge/70"
                      title="Opens the Experiments tab — full spread ships in Phase 2"
                    >
                      {row}
                    </button>
                  ) : (
                    <div className="flex w-full items-start gap-2 px-1">{row}</div>
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}
