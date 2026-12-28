import { Spread } from '../components/layout/Spread'
import { SketchRule } from '../components/svg/SketchRule'
import { MACHINE_GROUPS_DATA } from '../data/machines'

/**
 * Machines Required (spec_phase1 §4).
 * The interactive terminal-board SVGs ship next in Phase 1; this spread
 * lists the four machine groups with their real panel terminals.
 */
export function MachinesPage() {
  return (
    <Spread
      pageLabel="Machines"
      left={
        <div className="flex h-full flex-col">
          <h2 className="-rotate-1 font-hand text-4xl font-bold text-ink sm:text-5xl">
            Machines Required
          </h2>
          <SketchRule className="mt-2 h-3 w-40 text-pencil" />

          <div className="mt-8 grid flex-1 place-items-center rounded-lg border-2 border-dashed border-pencil-soft/60 p-8 text-center">
            <div>
              <p className="font-hand text-2xl text-pencil-soft">
                Interactive lab panel terminal boards mount here
              </p>
              <p className="mt-2 font-mono text-[11px] text-pencil-soft">
                tap a terminal → winding + bench hookup · Phase 1 build
              </p>
            </div>
          </div>

          <p className="mt-6 -rotate-1 font-hand text-xl text-redpen">
            Each machine carries one critical trap — learn it before the MCB.
          </p>
        </div>
      }
      right={
        <div>
          <h3 className="font-hand text-3xl font-semibold text-ink">On the bench</h3>
          <SketchRule className="mt-1 h-3 w-28 text-pencil" />
          {MACHINE_GROUPS_DATA.map((group) => (
            <section key={group.id} className="mt-4">
              <h4 className="font-hand text-xl font-semibold text-redpen">{group.title}</h4>
              {group.machines.map((machine) => (
                <div key={machine.id} className="mt-2">
                  <p className="font-sans text-sm font-semibold text-ink">{machine.name}</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {machine.terminals.map((terminal) => (
                      <span
                        key={terminal.id}
                        className="sketch-border-sm px-1.5 py-0.5 font-mono text-[10px] text-pencil"
                        title={`${terminal.winding}: ${terminal.note}`}
                      >
                        {terminal.id}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      }
    />
  )
}
