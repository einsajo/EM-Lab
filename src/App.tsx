import { useState } from 'react'
import { CoverPage } from './pages/CoverPage'
import { WorkbenchShell } from './components/layout/WorkbenchShell'
import { ExperimentsPanel } from './pages/ExperimentsPanel'
import { InstrumentsPanel } from './pages/InstrumentsPanel'
import { MachinesPanel } from './pages/MachinesPanel'
import type { SectionId } from './data/types'

type View = 'cover' | 'workbench'

export default function App() {
  const [view, setView] = useState<View>('cover')
  const [tab, setTab] = useState<SectionId>('experiments')

  /** Flip into the Workbench — deep-linking a section when the cover asks for one. */
  const flipTo = (section?: SectionId) => {
    if (section) setTab(section)
    setView('workbench')
  }

  if (view === 'cover') {
    return <CoverPage key="cover" onFlip={flipTo} />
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
