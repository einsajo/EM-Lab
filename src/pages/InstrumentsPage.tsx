import { Spread } from '../components/layout/Spread'
import { SketchRule } from '../components/svg/SketchRule'
import { INSTRUMENTS } from '../data/instruments'

/**
 * Instruments & Bench Gear (spec_phase1 §3).
 * The interactive pencil SVG panels + rule/trap cards ship next in Phase 1;
 * this spread proves the data wiring by listing the bench lineup.
 */
export function InstrumentsPage() {
  return (
    <Spread
      pageLabel="Instruments"
      left={
        <div className="flex h-full flex-col">
          <h2 className="-rotate-1 font-hand text-4xl font-bold text-ink sm:text-5xl">
            Instruments &amp; Bench Gear
          </h2>
          <SketchRule className="mt-2 h-3 w-48 text-pencil" />

          <div className="mt-8 grid flex-1 place-items-center rounded-lg border-2 border-dashed border-pencil-soft/60 p-8 text-center">
            <div>
              <p className="font-hand text-2xl text-pencil-soft">
                Interactive pencil SVG bench panels mount here
              </p>
              <p className="mt-2 font-mono text-[11px] text-pencil-soft">
                src/components/svg/ — Phase 1 build
              </p>
            </div>
          </div>

          <p className="mt-6 -rotate-1 font-hand text-xl text-redpen">
            Every meter gets a trap card — the &ldquo;why&rdquo; behind the rule.
          </p>
        </div>
      }
      right={
        <div>
          <h3 className="font-hand text-3xl font-semibold text-ink">Bench lineup</h3>
          <SketchRule className="mt-1 h-3 w-32 text-pencil" />
          <ul className="mt-4">
            {INSTRUMENTS.map((instrument) => (
              <li key={instrument.id} className="border-b border-ruled/60 py-2.5 last:border-b-0">
                <p className="font-sans text-sm font-semibold text-ink">{instrument.name}</p>
                <p className="mt-0.5 font-mono text-[11px] leading-5 text-pencil">
                  {instrument.tagline}
                </p>
              </li>
            ))}
          </ul>
        </div>
      }
    />
  )
}
