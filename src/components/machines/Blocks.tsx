import { useEffect, useState } from 'react'
import type { MachinePart, MachineEquation, MachineSpec } from '../../data/types'

/** Block 1 bottom: Winding · Behavior · Use, updates with the selected pill. */
export function SpecStrip({ spec }: { spec: MachineSpec }) {
  return (
    <div className="mt-2 rounded-md border border-line bg-bench px-3 py-2">
      <div className="grid gap-x-4 gap-y-1 text-[11px] leading-snug sm:grid-cols-3">
        <p>
          <span className="mr-1.5 font-mono text-[9px] tracking-[0.15em] text-neutral-600">WINDING</span>
          <span className="text-neutral-300">{spec.winding}</span>
        </p>
        <p>
          <span className="mr-1.5 font-mono text-[9px] tracking-[0.15em] text-neutral-600">BEHAVIOR</span>
          <span className="text-neutral-300">{spec.behavior}</span>
        </p>
        <p>
          <span className="mr-1.5 font-mono text-[9px] tracking-[0.15em] text-neutral-600">USE</span>
          <span className="text-neutral-300">{spec.use}</span>
        </p>
      </div>
    </div>
  )
}

/** Block 2: 2×2 core-part cards. */
export function PartsGrid({ parts }: { parts: MachinePart[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {parts.map((p) => (
        <div key={p.name} className="rounded-lg border border-line bg-panel p-3">
          <p className="text-[13px] font-semibold text-neutral-100">{p.name}</p>
          <p className="mt-1 text-[12px] leading-snug text-neutral-400">{p.line}</p>
        </div>
      ))}
    </div>
  )
}

/** Block 3: monospace equation tiles + variable key. */
export function EquationsGrid({
  equations,
  mode,
}: {
  equations: MachineEquation[]
  mode?: 'motor' | 'generator'
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {equations.map((eq, i) => {
        const formula =
          eq.dynamic === 'dc-mode'
            ? mode === 'generator'
              ? 'Eg = V + Ia·Ra'
              : 'Eb = V − Ia·Ra'
            : eq.formula
        const key =
          eq.dynamic === 'dc-mode'
            ? mode === 'generator'
              ? 'Generator — induced EMF exceeds V'
              : 'Motor — back-EMF opposes V'
            : eq.key
        return (
          <div key={i} className="rounded-lg border border-line bg-bench px-3 py-2.5">
            <code className="block font-mono text-[13px] leading-snug text-neutral-100">{formula}</code>
            <p className="mt-1 font-mono text-[10px] text-neutral-500">{key}</p>
          </div>
        )
      })}
    </div>
  )
}

/** Block 4a: losses as compact chips. */
export function LossesChips({ losses }: { losses: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {losses.map((loss) => (
        <span
          key={loss}
          className="rounded-full border border-line bg-panel px-2.5 py-1 font-mono text-[10px] text-neutral-300"
        >
          {loss}
        </span>
      ))}
    </div>
  )
}

/** Block 4b: tappable pre-flight checklist — session-scoped, resets on reload. */
export function PreflightChecklist({ groupId, items }: { groupId: string; items: string[] }) {
  const key = `emlab.preflight.${groupId}`
  const [checked, setChecked] = useState<Record<number, boolean>>(() => {
    try {
      const raw = sessionStorage.getItem(key)
      return raw ? (JSON.parse(raw) as Record<number, boolean>) : {}
    } catch {
      return {}
    }
  })
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(checked))
    } catch {
      /* ignore */
    }
  }, [key, checked])

  const doneCount = items.filter((_, i) => checked[i]).length
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
          BEFORE YOU ENERGIZE · {doneCount}/{items.length}
        </p>
        {doneCount > 0 && (
          <button
            type="button"
            onClick={() => setChecked({})}
            className="cursor-pointer font-mono text-[9px] text-neutral-600 transition-colors duration-150 hover:text-neutral-300"
          >
            RESET
          </button>
        )}
      </div>
      <ul className="mt-2 space-y-1.5">
        {items.map((item, i) => {
          const on = !!checked[i]
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => setChecked((c) => ({ ...c, [i]: !c[i] }))}
                aria-pressed={on}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-md border border-line bg-panel px-2.5 py-1.5 text-left transition-colors duration-150 hover:border-neutral-500"
              >
                <span
                  className={`grid h-4 w-4 shrink-0 place-items-center rounded-sm border transition-colors duration-150 ${
                    on ? 'border-accent bg-accent text-bench' : 'border-neutral-600'
                  }`}
                >
                  {on && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M1.5 5.5 L4 8 L8.5 2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className={`text-[12px] leading-snug ${on ? 'text-neutral-500 line-through' : 'text-neutral-200'}`}>
                  {item}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Block 4c: amber lab-trap box. */
export function TrapsBox({ traps }: { traps: string[] }) {
  return (
    <div className="rounded-lg border border-trap/70 bg-trap/5 p-3">
      <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-trap">LAB TRAPS</p>
      <ul className="mt-2 space-y-1.5">
        {traps.map((trap, i) => (
          <li key={i} className="flex gap-2 text-[12.5px] leading-snug text-neutral-200">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-trap" />
            {trap}
          </li>
        ))}
      </ul>
    </div>
  )
}
