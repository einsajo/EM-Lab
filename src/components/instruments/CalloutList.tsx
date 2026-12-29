import type { Callout } from '../../data/types'

interface CalloutListProps {
  callouts: Callout[]
  active: string | null
  onToggle: (badge: string) => void
}

/**
 * Slot A callout rows — every schematic part described directly under
 * the diagram. Tapping a row (or its SVG badge) highlights both in cyan.
 */
export function CalloutList({ callouts, active, onToggle }: CalloutListProps) {
  return (
    <ul className="mt-3 divide-y divide-line/70 border-t border-line">
      {callouts.map((c) => {
        const isActive = active === c.badge
        return (
          <li key={c.badge}>
            <button
              type="button"
              onClick={() => onToggle(c.badge)}
              aria-pressed={isActive}
              className="flex w-full cursor-pointer items-start gap-3 px-1 py-2.5 text-left transition-colors duration-150"
            >
              <span
                className={[
                  'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border font-mono text-[10px] transition-colors duration-150',
                  isActive
                    ? 'border-accent bg-accent text-bench font-semibold'
                    : 'border-neutral-600 text-neutral-300',
                ].join(' ')}
              >
                {c.badge}
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-sm font-medium transition-colors duration-150 ${
                    isActive ? 'text-accent' : 'text-neutral-100'
                  }`}
                >
                  {c.title}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-neutral-400">
                  {c.detail}
                </span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
