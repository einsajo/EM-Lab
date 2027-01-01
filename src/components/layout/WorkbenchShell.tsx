import type { ReactNode } from 'react'
import { CircuitBoard, Gauge, Cog, Zap } from 'lucide-react'
import type { SectionId } from '../../data/types'

const PRIMARY_TABS: Array<{ id: SectionId; label: string; Icon: typeof CircuitBoard }> = [
  { id: 'experiments', label: 'Experiments', Icon: CircuitBoard },
  { id: 'instruments', label: 'Instruments', Icon: Gauge },
  { id: 'machines', label: 'Machines', Icon: Cog },
]

interface WorkbenchShellProps {
  tab: SectionId
  onTab: (tab: SectionId) => void
  onBack: () => void
  children: ReactNode
}

export function WorkbenchShell({ tab, onTab, onBack, children }: WorkbenchShellProps) {
  return (
    <div className="workbench min-h-screen bg-bench pb-24 md:pb-8">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-bench/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Return to EM-Lab launch screen"
            title="EM-Lab home"
            className="group inline-flex items-center gap-2 rounded-lg px-2 py-2 text-neutral-400 transition-colors hover:text-neutral-100"
          >
            <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.035] transition-colors group-hover:border-cyan-400/40">
              <Zap size={16} className="text-cyan-300" />
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.18em] sm:inline">EM-LAB</span>
          </button>

          <nav aria-label="Main sections" className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0b0b0e] p-1 md:flex">
            {PRIMARY_TABS.map(({ id, label, Icon }) => {
              const active = tab === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onTab(id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs transition-colors ${active ? 'bg-white/[0.09] text-neutral-100' : 'text-neutral-500 hover:text-neutral-200'}`}
                >
                  <Icon size={15} className={active ? 'text-cyan-300' : 'text-neutral-500'} strokeWidth={1.8} />
                  {label}
                </button>
              )
            })}
          </nav>
          <span className="hidden w-20 text-right font-mono text-[9px] tracking-[0.15em] text-neutral-600 lg:block">EE · EEE · ECE</span>
          <nav aria-label="Main sections" className="fixed bottom-3 left-1/2 z-40 flex w-[min(92vw,390px)] -translate-x-1/2 items-center justify-around rounded-full border border-white/10 bg-[#101014]/95 p-1.5 shadow-[0_12px_40px_rgb(0_0_0/0.55)] backdrop-blur-xl md:hidden" style={{ paddingBottom: 'max(6px, env(safe-area-inset-bottom))' }}>
            {PRIMARY_TABS.map(({ id, label, Icon }) => {
              const active = tab === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onTab(id)}
                  className={`flex min-w-[88px] flex-col items-center gap-1 rounded-full px-3 py-2 text-[10px] transition-colors ${active ? 'bg-white/[0.09] text-neutral-100' : 'text-neutral-500'}`}
                >
                  <Icon size={17} className={active ? 'text-cyan-300' : 'text-neutral-500'} strokeWidth={1.8} />
                  {label}
                </button>
              )
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-7">{children}</main>
    </div>
  )
}
