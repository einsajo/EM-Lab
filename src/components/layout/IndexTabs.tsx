export type TabId = 'intro' | 'instruments' | 'machines' | 'experiments'

interface TabDef {
  id: TabId
  label: string
}

/** Persistent side index tabs (spec_phase1 §1). */
export const TABS: TabDef[] = [
  { id: 'intro', label: 'Intro' },
  { id: 'instruments', label: 'Instruments' },
  { id: 'machines', label: 'Machines' },
  { id: 'experiments', label: 'Experiments' },
]

interface IndexTabsProps {
  active: TabId
  onSelect: (tab: TabId) => void
}

/**
 * Stitched index tabs sticking out of the book's right edge.
 * Vertical like a real record book's thumb index; 150ms snap on switch.
 */
export function IndexTabs({ active, onSelect }: IndexTabsProps) {
  return (
    <nav
      aria-label="Record book index"
      className="fixed right-0 top-[16%] z-40 flex flex-col items-end gap-1.5"
    >
      {TABS.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(tab.id)}
            className={[
              'cursor-pointer rounded-l-lg border-2 border-r-0 px-1.5 py-3 font-hand text-lg leading-none shadow-md transition-all duration-150 [writing-mode:vertical-rl]',
              isActive
                ? '-translate-x-1 border-ink bg-ink text-paper shadow-lg'
                : 'border-pencil-soft bg-paper-edge text-pencil hover:-translate-x-0.5 hover:bg-paper',
            ].join(' ')}
          >
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
