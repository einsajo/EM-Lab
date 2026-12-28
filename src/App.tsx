import { useState } from 'react'
import { RecordBookShell } from './components/layout/RecordBookShell'
import type { TabId } from './components/layout/IndexTabs'
import { IntroPage } from './pages/IntroPage'
import { InstrumentsPage } from './pages/InstrumentsPage'
import { MachinesPage } from './pages/MachinesPage'
import { ExperimentsPage } from './pages/ExperimentsPage'

export default function App() {
  const [tab, setTab] = useState<TabId>('intro')

  return (
    <RecordBookShell activeTab={tab} onTabChange={setTab}>
      {tab === 'intro' && <IntroPage onNavigate={setTab} />}
      {tab === 'instruments' && <InstrumentsPage />}
      {tab === 'machines' && <MachinesPage />}
      {tab === 'experiments' && <ExperimentsPage />}
    </RecordBookShell>
  )
}
