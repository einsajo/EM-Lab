import { useState } from 'react'
import { SubTabRail } from '../components/layout/SubTabRail'
import { CalloutList } from '../components/instruments/CalloutList'
import { DemoFrame } from '../components/instruments/DemoFrame'
import { FlashcardGrid } from '../components/instruments/Flashcards'
import { SCHEMATICS } from '../components/svg/instruments'
import { DEMOS } from '../components/svg/demos'
import { INSTRUMENTS } from '../data/instruments'
import type { Instrument } from '../data/types'

const DEMO_TITLES: Record<string, string> = {
  ammeter: 'DUAL-RANGE MULTIPLYING FACTOR',
  voltmeter: 'RANGE SELECTION',
  wattmeter: 'MF & CC RANGE LINKS',
  tachometer: 'COAXIAL CONTACT PICKUP',
  rheostat: 'SERIES vs POTENTIAL DIVIDER',
  variac: 'SOFT VOLTAGE RAMP',
  'starter-dc': 'DC 3-POINT START SEQUENCE',
}

/** Instruments tab: 7 sub-tabs, exact A/B/C slot layout per instrument. */
export function InstrumentsPanel() {
  const [instId, setInstId] = useState(INSTRUMENTS[0].id)
  const instrument = INSTRUMENTS.find((i) => i.id === instId)!

  return (
    <div>
      <SubTabRail
        ariaLabel="Bench instruments"
        items={INSTRUMENTS.map((i) => ({ id: i.id, label: i.name }))}
        active={instId}
        onSelect={setInstId}
      />
      <InstrumentView key={instrument.id} instrument={instrument} />
    </div>
  )
}

function InstrumentView({ instrument }: { instrument: Instrument }) {
  const [variantId, setVariantId] = useState(instrument.variants?.[0]?.id)
  const [activeBadge, setActiveBadge] = useState<string | null>(null)

  const variant = instrument.variants?.find((v) => v.id === variantId)
  const callouts = variant ? variant.callouts : instrument.callouts
  const schematicId = variant ? `${instrument.id}-${variant.id}` : instrument.id
  const Schematic = SCHEMATICS[schematicId]
  const Demo = DEMOS[instrument.demoId]

  const toggleBadge = (badge: string) =>
    setActiveBadge((cur) => (cur === badge ? null : badge))

  return (
    <div className="animate-view-in mt-4">
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="text-lg font-semibold text-neutral-100">{instrument.name}</h2>
        <span className="font-mono text-[11px] text-neutral-500">{instrument.sub}</span>
        {instrument.variants && (
          <div className="ml-auto flex gap-1.5">
            {instrument.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={v.id === variantId}
                onClick={() => {
                  setVariantId(v.id)
                  setActiveBadge(null)
                }}
                className={[
                  'cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors duration-150',
                  v.id === variantId
                    ? 'border-accent text-accent'
                    : 'border-line text-neutral-400 hover:text-neutral-200',
                ].join(' ')}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <div className="mt-3 grid gap-4 lg:grid-cols-12">
        {/* Slot A — schematic + callouts */}
        <section className="overflow-hidden rounded-lg border border-line bg-panel lg:col-span-7">
          <div className="border-b border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-neutral-500">
            A · SCHEMATIC + CALLOUTS
          </div>
          <div className="p-3">
            <div key={schematicId} className="animate-view-in">
              <Schematic active={activeBadge} onBadge={toggleBadge} />
            </div>
            <CalloutList
              key={`callouts-${schematicId}`}
              callouts={callouts}
              active={activeBadge}
              onToggle={toggleBadge}
            />
          </div>
        </section>

        {/* Slot B — bench demo */}
        <div className="lg:col-span-5">
          <DemoFrame title={DEMO_TITLES[instrument.demoId] ?? 'BENCH DEMO'}>
            <Demo />
          </DemoFrame>
        </div>

        {/* Slot C — flip flashcards */}
        <section className="lg:col-span-12">
          <div className="mb-3 border-b border-line pb-1.5 font-mono text-[10px] tracking-[0.2em] text-neutral-500">
            C · FLASHCARDS
          </div>
          <FlashcardGrid cards={instrument.flashcards} />
        </section>
      </div>
    </div>
  )
}
