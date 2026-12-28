import type { ReactNode } from 'react'
import { IndexTabs } from './IndexTabs'
import type { TabId } from './IndexTabs'

interface RecordBookShellProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  children: ReactNode
}

/**
 * The open record book on a desk.
 * Desktop: classic 2-page spread (handled by Spread). Mobile: single page.
 * The side index tabs are persistent across every page.
 */
export function RecordBookShell({ activeTab, onTabChange, children }: RecordBookShellProps) {
  return (
    <div className="min-h-screen bg-desk bg-[radial-gradient(ellipse_at_top,rgb(255_240_200/0.06),transparent_55%)]">
      <IndexTabs active={activeTab} onSelect={onTabChange} />
      <main className="mx-auto w-full max-w-6xl px-3 pb-12 pt-5 pr-12 sm:px-6 sm:pr-14 lg:px-10 lg:py-8 lg:pr-16">
        {/* key remounts the spread so the 150ms page-in runs on every tab switch */}
        <div key={activeTab} className="animate-page-in">
          {children}
        </div>
      </main>
    </div>
  )
}
