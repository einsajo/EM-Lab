interface SubTabRailProps<T extends string> {
  items: Array<{ id: T; label: string }>
  active: T
  onSelect: (id: T) => void
  ariaLabel: string
}

/**
 * Horizontally scrollable sub-tab rail (mobile-first).
 * Active chip is cyan; inactive are 1px #262626 outlines.
 */
export function SubTabRail<T extends string>({ items, active, onSelect, ariaLabel }: SubTabRailProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="scrollbar-none -mx-3 flex gap-1.5 overflow-x-auto px-3 pb-1 sm:mx-0 sm:px-0"
    >
      {items.map((item) => {
        const isActive = item.id === active
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(item.id)}
            className={[
              'shrink-0 cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs whitespace-nowrap transition-colors duration-150',
              isActive
                ? 'border-accent text-accent'
                : 'border-line text-neutral-400 hover:border-neutral-500 hover:text-neutral-200',
            ].join(' ')}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
