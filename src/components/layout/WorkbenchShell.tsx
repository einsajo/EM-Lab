import type { ReactNode } from 'react'
import type { SectionId } from '../../data/types'

const PRIMARY_TABS: Array<{ id: SectionId; label: string }> = [
  { id: 'experiments', label: 'Experiments' },
  { id: 'instruments', label: 'Instruments' },
  { id: 'machines', label: 'Machines' },
]

interface WorkbenchShellProps {
  tab: SectionId
  onTab: (tab: SectionId) => void
  onBack: () => void
  children: ReactNode
}

/**
 * Workbench shell: pure black bench, top primary tabs
 * (Experiments default), subtle back-to-cover icon top-left.
 */
export function WorkbenchShell({ tab, onTab, onBack, children }: WorkbenchShellProps) {
  return (
    <div className="animate-view-in min-h-screen bg-bench">
      {/* aged-paper frame — ties the black bench to the cream cover */}
      <div
        className="pointer-events-none fixed inset-0 z-50 border-[5px] border-paper-edge"
        aria-hidden="true"
      />
      <header className="sticky top-0 z-30 border-b border-line bg-bench/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-1 px-2 sm:px-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to cover"
            title="Back to cover"
            className="cursor-pointer rounded p-2 text-neutral-500 transition-colors duration-150 hover:text-accent"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 3 L5 8 L10 13" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="hidden font-mono text-[10px] tracking-[0.3em] text-neutral-600 sm:inline">
            EM-LAB
          </span>
          <nav className="ml-auto flex" aria-label="Primary">
            {PRIMARY_TABS.map((t) => {
              const isActive = t.id === tab
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onTab(t.id)}
                  className={[
                    'cursor-pointer border-b-2 px-3 py-3 font-mono text-xs transition-colors duration-150 sm:px-4 sm:text-sm',
                    isActive
                      ? 'border-accent text-accent'
                      : 'border-transparent text-neutral-400 hover:text-neutral-200',
                  ].join(' ')}
                >
                  {t.label}
                </button>
              )
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-3 py-4 sm:px-6 sm:py-6">{children}</main>
    </div>
  )
}
