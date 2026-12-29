import { useState } from 'react'
import { CoverPage } from './pages/CoverPage'
import { WorkbenchShell } from './components/layout/WorkbenchShell'
import type { PrimaryTab } from './components/layout/WorkbenchShell'
import { ExperimentsPanel } from './pages/ExperimentsPanel'
import { InstrumentsPanel } from './pages/InstrumentsPanel'
import { MachinesPanel } from './pages/MachinesPanel'

type View = 'cover' | 'workbench'

export default function App() {
  const [view, setView] = useState<View>('cover')
  const [tab, setTab] = useState<PrimaryTab>('experiments')

  if (view === 'cover') {
    return <CoverPage key="cover" onFlip={() => setView('workbench')} />
  }

  return (
    <WorkbenchShell
      key="workbench"
      tab={tab}
      onTab={setTab}
      onBack={() => setView('cover')}
    >
      <div key={tab} className="animate-view-in">
        {tab === 'experiments' && <ExperimentsPanel />}
        {tab === 'instruments' && <InstrumentsPanel />}
        {tab === 'machines' && <MachinesPanel />}
      </div>
    </WorkbenchShell>
  )
}
