import { useEffect, useRef, useState } from 'react'
import { Activity, Cable, ChevronLeft, ChevronRight, CircuitBoard, Cog, Gauge, RotateCw, SlidersHorizontal, Zap } from 'lucide-react'

interface SubTabRailProps<T extends string> {
  items: Array<{ id: T; label: string }>
  active: T
  onSelect: (id: T) => void
  ariaLabel: string
}

function ElectricalIcon({ label }: { label: string }) {
  const key = label.toLowerCase()
  const Icon = key.includes('ammeter') || key.includes('tachometer') ? Gauge
    : key.includes('voltmeter') ? Activity
    : key.includes('wattmeter') ? Zap
    : key.includes('megger') || key.includes('transformer') ? Cable
    : key.includes('rheostat') || key.includes('variac') ? SlidersHorizontal
    : key.includes('induction') || key.includes('machine') ? Cog
    : key.includes('synchronous') ? RotateCw
    : CircuitBoard
  return <Icon size={13} strokeWidth={1.8} aria-hidden="true" />
}

/** Horizontal selectors expose a visible scroll cue whenever options overflow. */
export function SubTabRail<T extends string>({ items, active, onSelect, ariaLabel }: SubTabRailProps<T>) {
  const railRef = useRef<HTMLDivElement>(null)
  const [canScroll, setCanScroll] = useState(false)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const update = () => {
      setCanScroll(rail.scrollWidth > rail.clientWidth + 2)
      setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(rail)
    return () => observer.disconnect()
  }, [items.length])

  const nudge = () => {
    const rail = railRef.current
    if (!rail) return
    rail.scrollBy({ left: atEnd ? -Math.max(180, rail.clientWidth * 0.7) : Math.max(180, rail.clientWidth * 0.7), behavior: 'smooth' })
  }

  return (
    <div className="min-w-0">
      <div
        ref={railRef}
        role="tablist"
        aria-label={ariaLabel}
        onScroll={(event) => {
          const rail = event.currentTarget
          setAtEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2)
        }}
        className="subtab-rail -mx-3 flex min-w-0 gap-1.5 overflow-x-auto px-3 pb-2 sm:mx-0 sm:px-0"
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
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs whitespace-nowrap transition-colors duration-150 ${selected ? 'border-neutral-500 bg-white/[0.045] text-neutral-100' : 'border-transparent text-neutral-500 hover:border-white/10 hover:bg-white/[0.025] hover:text-neutral-300'}`}
            >
              <span className={selected ? 'text-cyan-300' : 'text-neutral-600'}><ElectricalIcon label={item.label} /></span>
              {item.label}
            </button>
          )
        })}
      </div>
      {canScroll && (
        <button
          type="button"
          onClick={nudge}
          className="mt-1 inline-flex items-center gap-1 rounded px-1 py-1 font-mono text-[9px] tracking-[0.14em] text-neutral-500 transition-colors hover:text-neutral-300"
          aria-label={atEnd ? 'Scroll tabs back to the beginning' : 'Scroll tabs to see more options'}
        >
          {atEnd ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
          {atEnd ? 'SCROLL BACK' : 'SWIPE / SCROLL FOR MORE'}
        </button>
      )}
    </div>
  )
}
