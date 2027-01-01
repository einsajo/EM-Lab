import { useState } from 'react'
import type { ObsRow, ObsTable } from '../../data/types'
import { CIRCUITS } from './circuits'
import { cellDisplay } from '../../lib/obsRows'
import type { RawRow } from '../../lib/obsRows'

interface CircuitTableProps {
  circuitId: string
  table: ObsTable
  rows: RawRow[]
  onCell: (ri: number, key: string, value: string) => void
  onAddRow: () => void
  onReset: () => void
  completeRows: ObsRow[]
  computedByIndex: Array<ObsRow | undefined>
  validationByIndex: Array<Record<string, string>>
}

/**
 * Slot 2 — circuit + live observation table.
 * Students type real bench readings into input columns; computed
 * columns fill in live. Tap a column header ⇄ its meter highlights.
 */
export function CircuitTable({ circuitId, table, rows, onCell, onAddRow, onReset, completeRows, computedByIndex, validationByIndex }: CircuitTableProps) {
  const [activeMeter, setActiveMeter] = useState<string | null>(null)
  const Circuit = CIRCUITS[circuitId]
  const toggleMeter = (id: string) => setActiveMeter((cur) => (cur === id ? null : id))

  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
          2 · CIRCUIT + OBSERVATION TABLE
        </p>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer rounded-md border border-line px-3 py-1.5 font-mono text-[10px] tracking-wide text-neutral-300 transition-colors duration-150 hover:border-neutral-400 hover:bg-white/5 hover:text-white"
        >
          RESET
        </button>
      </div>

      <div className="rounded-xl border border-line bg-panel p-3 shadow-[0_12px_32px_rgb(0_0_0/0.18)] sm:p-4">
        <div className="mt-1 overflow-x-auto overscroll-x-contain rounded-lg border border-line/70 bg-bench/35 px-2 py-3 sm:px-4">
          <div className="mx-auto w-full min-w-[520px] max-w-[680px]">
            <Circuit activeMeter={activeMeter} onMeter={toggleMeter} />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-line/80">
          <table className="w-full min-w-max border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-panel">
              <tr>
                {table.columns.map((col) => (
                  <th key={col.key} className="border-b border-line bg-white/[0.035] px-2.5 py-2.5 whitespace-nowrap">
                    {col.meterId ? (
                      <button
                        type="button"
                        onClick={() => toggleMeter(col.meterId!)}
                        aria-pressed={activeMeter === col.meterId}
                        className={`cursor-pointer rounded-md px-1.5 py-1 font-mono text-[11px] font-semibold tracking-wide transition-colors duration-150 ${
                          activeMeter === col.meterId ? 'text-accent' : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        {col.header}
                      </button>
                    ) : (
                      <span className="px-1.5 font-mono text-[11px] font-semibold tracking-wide text-neutral-300">{col.header}</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((raw, ri) => {
                return (
                  <tr key={ri} className="border-b border-line/70 last:border-0 odd:bg-white/[0.015] hover:bg-white/[0.035]">
                    {table.columns.map((col) => {
                      const isActive = col.meterId && activeMeter === col.meterId
                      if (col.input) {
                        return (
                          <td key={col.key} className="border-r border-line/50 px-2.5 py-2 last:border-r-0">
                            <input
                              value={raw[col.key] ?? ''}
                              onChange={(e) => onCell(ri, col.key, e.target.value)}
                              inputMode="decimal"
                              min={col.min ?? 0}
                              max={col.max}
                              aria-invalid={Boolean(validationByIndex[ri]?.[col.key])}
                              placeholder="—"
                              aria-label={`${col.header} row ${ri + 1}`}
                              className={`h-9 w-[4.5rem] rounded-md border bg-bench px-2 font-mono text-[12px] tabular-nums outline-none transition-colors duration-150 placeholder:text-neutral-600 ${
                                validationByIndex[ri]?.[col.key] ? 'border-rose-500 text-rose-100 focus:border-rose-400' : isActive ? 'border-accent text-accent' : 'border-line text-neutral-100 focus:border-neutral-400'
                              }`}
                            />
                            {validationByIndex[ri]?.[col.key] && (
                              <span className="mt-1 block max-w-[7rem] font-mono text-[9px] leading-tight text-rose-300" role="alert">
                                {validationByIndex[ri][col.key]}
                              </span>
                            )}
                          </td>
                        )
                      }
                      const display = cellDisplay(col, raw, computedByIndex[ri])
                      const live = display !== '·'
                      return (
                        <td
                          key={col.key}
                          className={`border-r border-line/50 px-2.5 py-2.5 font-mono text-[12px] tabular-nums last:border-r-0 ${
                            live ? (isActive ? 'text-accent' : 'text-neutral-200') : 'text-neutral-700'
                          }`}
                        >
                          {display}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-3">
          <button
            type="button"
            onClick={onAddRow}
            className="cursor-pointer rounded-md border border-line px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wide text-neutral-200 transition-colors duration-150 hover:border-accent hover:bg-accent/10 hover:text-accent"
          >
            + ROW
          </button>
          <p className="font-mono text-[10px] tracking-wide text-neutral-400">
            {completeRows.length} of {rows.length} rows complete
          </p>
        </div>
      </div>
    </section>
  )
}
