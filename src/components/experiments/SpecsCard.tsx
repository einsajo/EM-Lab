import type { MachineSpecs } from '../../data/types'

function SpecRows({ tag, rows }: { tag: string; rows: Array<{ label: string; value: string }> }) {
  return (
    <div className="rounded-lg border border-line bg-panel px-3 py-2.5">
      <p className="font-mono text-[9px] tracking-[0.2em] text-neutral-500">{tag}</p>
      <div className="mt-1.5 space-y-1">
        {rows.map((row) => (
          <p key={row.label} className="flex items-baseline justify-between gap-3 text-[13px]">
            <span className="text-neutral-400">{row.label}</span>
            <span className="font-mono text-[12px] text-neutral-100">{row.value}</span>
          </p>
        ))}
      </div>
    </div>
  )
}

/** Slot 1 — machine specs & limits with the amber STOP LIMIT bar. */
export function SpecsCard({ specs }: { specs: MachineSpecs }) {
  return (
    <section>
      <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-neutral-500">
        1 · MACHINE SPECS &amp; LIMITS
      </p>
      <div className="space-y-2">
        <SpecRows tag="ON NAMEPLATE" rows={specs.nameplate} />
        <SpecRows tag="CALCULATE / MEASURE FIRST" rows={specs.measureFirst} />
        <div className="flex items-center gap-2.5 rounded-lg border border-trap/70 bg-trap/5 px-3 py-2">
          <span className="font-mono text-[10px] font-semibold tracking-[0.15em] text-trap">STOP LIMIT</span>
          <span className="text-[12.5px] leading-snug text-neutral-200">{specs.stopLimit}</span>
        </div>
      </div>
    </section>
  )
}
