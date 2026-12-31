import { useEffect, useState } from 'react'
import { CoverPage } from './pages/CoverPage'
import { WorkbenchShell } from './components/layout/WorkbenchShell'
import { ExperimentsPanel } from './pages/ExperimentsPanel'
import { InstrumentsPanel } from './pages/InstrumentsPanel'
import { MachinesPanel } from './pages/MachinesPanel'
import { loadLS, saveLS } from './lib/persist'
import type { SectionId } from './data/types'

type View = 'cover' | 'workbench'

/**
 * Cover ⇄ Workbench as a 3D page flip (flashcard-style).
 * The mounted view plays flip-out when `leaving`; its animation-end
 * swaps the view and the next one flip-ins on mount.
 * View + primary tab persist in localStorage so the app reopens where
 * the student left off.
 */
export default function App() {
  const [view, setView] = useState<View>(() => loadLS<View>('emlab.view', 'cover'))
  const [tab, setTab] = useState<SectionId>(() => loadLS<SectionId>('emlab.tab', 'experiments'))
  const [leaving, setLeaving] = useState(false)

  useEffect(() => saveLS('emlab.view', view), [view])
  useEffect(() => saveLS('emlab.tab', tab), [tab])

  const flipTo = (section?: SectionId) => {
    if (section) setTab(section)
    setLeaving(true)
  }

  const swap = () => {
    setLeaving(false)
    setView((v) => (v === 'cover' ? 'workbench' : 'cover'))
  }

  const onOutEnd = (e: React.AnimationEvent) => {
    if (leaving && e.animationName === 'flip-out') swap()
  }

  if (view === 'cover') {
    return <CoverPage onFlip={flipTo} leaving={leaving} onFlipOutEnd={onOutEnd} />
  }

  return (
    <div
      className={leaving ? 'animate-flip-out' : 'animate-flip-in'}
      onAnimationEnd={onOutEnd}
    >
      <WorkbenchShell tab={tab} onTab={setTab} onBack={() => setLeaving(true)}>
        <div key={tab} className="animate-view-in">
          {tab === 'experiments' && <ExperimentsPanel />}
          {tab === 'instruments' && <InstrumentsPanel />}
          {tab === 'machines' && <MachinesPanel />}
        </div>
      </WorkbenchShell>
    </div>
  )
}
