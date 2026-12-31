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
}

/**
 * Slot 2 — circuit + live observation table.
 * Students type real bench readings into input columns; computed
 * columns fill in live. Tap a column header ⇄ its meter highlights.
 */
export function CircuitTable({ circuitId, table, rows, onCell, onAddRow, onReset, completeRows, computedByIndex }: CircuitTableProps) {
  const [activeMeter, setActiveMeter] = useState<string | null>(null)
  const Circuit = CIRCUITS[circuitId]
  const toggleMeter = (id: string) => setActiveMeter((cur) => (cur === id ? null : id))

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
          2 · CIRCUIT + OBSERVATION TABLE
        </p>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer rounded border border-line px-2 py-0.5 font-mono text-[10px] text-neutral-500 transition-colors duration-150 hover:border-neutral-400 hover:text-neutral-300"
        >
          RESET
        </button>
      </div>

      <div className="rounded-lg border border-line bg-panel p-3">
        <Circuit activeMeter={activeMeter} onMeter={toggleMeter} />

        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                {table.columns.map((col) => (
                  <th key={col.key} className="border-b border-line px-1.5 py-1">
                    {col.meterId ? (
                      <button
                        type="button"
                        onClick={() => toggleMeter(col.meterId!)}
                        aria-pressed={activeMeter === col.meterId}
                        className={`cursor-pointer rounded px-1 font-mono text-[10px] transition-colors duration-150 ${
                          activeMeter === col.meterId ? 'text-accent' : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        {col.header}
                      </button>
                    ) : (
                      <span className="px-1 font-mono text-[10px] text-neutral-500">{col.header}</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((raw, ri) => {
                return (
                  <tr key={ri} className="border-b border-line/50 last:border-0">
                    {table.columns.map((col) => {
                      const isActive = col.meterId && activeMeter === col.meterId
                      if (col.input) {
                        return (
                          <td key={col.key} className="px-1.5 py-1">
                            <input
                              value={raw[col.key] ?? ''}
                              onChange={(e) => onCell(ri, col.key, e.target.value)}
                              inputMode="decimal"
                              placeholder="—"
                              aria-label={`${col.header} row ${ri + 1}`}
                              className={`w-14 rounded border bg-bench px-1.5 py-1 font-mono text-[11px] outline-none transition-colors duration-150 placeholder:text-neutral-700 ${
                                isActive ? 'border-accent text-accent' : 'border-line text-neutral-100 focus:border-neutral-400'
                              }`}
                            />
                          </td>
                        )
                      }
                      const display = cellDisplay(col, raw, computedByIndex[ri])
                      const live = display !== '·'
                      return (
                        <td
                          key={col.key}
                          className={`px-1.5 py-1.5 font-mono text-[11px] ${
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

        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={onAddRow}
            className="cursor-pointer rounded border border-line px-2 py-0.5 font-mono text-[10px] text-neutral-400 transition-colors duration-150 hover:border-accent hover:text-accent"
          >
            + ROW
          </button>
          <p className="font-mono text-[9px] text-neutral-600">
            {completeRows.length} of {rows.length} rows complete
          </p>
        </div>
      </div>
    </section>
  )
}
