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
      className="scrollbar-none -mx-3 flex gap-2 overflow-x-auto px-3 pb-2 sm:mx-0 sm:px-0"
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
              'shrink-0 cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-xs font-medium whitespace-nowrap transition-colors duration-150',
              isActive
                ? 'border-accent bg-accent/10 text-accent shadow-[inset_0_0_0_1px_rgb(233_216_166/0.12)]'
                : 'border-line bg-white/[0.025] text-neutral-300 hover:border-neutral-400 hover:bg-white/[0.05] hover:text-white',
            ].join(' ')}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
