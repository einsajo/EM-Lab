import { useEffect, useState } from 'react'
import { CoverPage } from './pages/CoverPage'
import { WorkbenchShell } from './components/layout/WorkbenchShell'
import { ExperimentsPanel } from './pages/ExperimentsPanel'
import { InstrumentsPanel } from './pages/InstrumentsPanel'
import { MachinesPanel } from './pages/MachinesPanel'
import { loadLS, saveLS } from './lib/persist'
import type { SectionId } from './data/types'

type View = 'cover' | 'workbench'

export default function App() {
  const [view, setView] = useState<View>(() => loadLS<View>('emlab.view', 'cover'))
  const [tab, setTab] = useState<SectionId>(() => loadLS<SectionId>('emlab.tab', 'experiments'))
  const [leaving, setLeaving] = useState(false)

  useEffect(() => saveLS('emlab.view', view), [view])
  useEffect(() => saveLS('emlab.tab', tab), [tab])

  const enter = (section?: SectionId) => {
    if (leaving) return
    if (section) setTab(section)
    setLeaving(true)
  }

  const transitionEnd = (event: React.AnimationEvent) => {
    if (!leaving || event.animationName !== 'launch-out') return
    setView((current) => current === 'cover' ? 'workbench' : 'cover')
    setLeaving(false)
  }

  if (view === 'cover') {
    return <CoverPage onEnter={enter} leaving={leaving} onTransitionEnd={transitionEnd} />
  }

  return (
    <div className={leaving ? 'animate-launch-out' : 'animate-launch-in'} onAnimationEnd={transitionEnd}>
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
