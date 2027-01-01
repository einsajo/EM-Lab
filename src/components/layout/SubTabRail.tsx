interface SubTabRailProps<T extends string> {
  items: Array<{ id: T; label: string }>
  active: T
  onSelect: (id: T) => void
  ariaLabel: string
}

/** Compact, neutral horizontal selector; active state uses a fine accent rule. */
export function SubTabRail<T extends string>({ items, active, onSelect, ariaLabel }: SubTabRailProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="scrollbar-none -mx-3 flex gap-1.5 overflow-x-auto px-3 pb-2 sm:mx-0 sm:px-0"
    >
      {items.map((item) => {
        const selected = item.id === active
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(item.id)}
            className={`shrink-0 cursor-pointer rounded-lg border px-3.5 py-2 font-mono text-xs whitespace-nowrap transition-colors duration-150 ${selected ? 'border-neutral-500 bg-white/[0.045] text-neutral-100' : 'border-transparent text-neutral-500 hover:border-white/10 hover:bg-white/[0.025] hover:text-neutral-300'}`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
