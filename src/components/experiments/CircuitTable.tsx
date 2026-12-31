import { useEffect, useState } from 'react'
import type { ObsTable } from '../../data/types'
import { CIRCUITS } from './circuits'

interface CircuitTableProps {
  circuitId: string
  table: ObsTable
}

const ROW_DELAYS = [1.4, 2.8, 4.2]

/**
 * Slot 2 — animated circuit + linked observation table.
 * Tap a column header ⇄ its meter highlights both ways; PLAY runs
 * current flow while sample rows populate in sequence.
 */
export function CircuitTable({ circuitId, table }: CircuitTableProps) {
  const [activeMeter, setActiveMeter] = useState<string | null>(null)
  const [runId, setRunId] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setPlaying(false), 8500)
    return () => clearTimeout(t)
  }, [playing, runId])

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
          onClick={() => {
            setRunId((k) => k + 1)
            setPlaying(true)
          }}
          className="cursor-pointer rounded border border-line px-2 py-0.5 font-mono text-[10px] text-neutral-400 transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          {runId === 0 ? 'PLAY' : 'REPLAY'}
        </button>
      </div>

      <div className="rounded-lg border border-line bg-panel p-3" key={runId}>
        <Circuit activeMeter={activeMeter} playing={playing} onMeter={toggleMeter} />

        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="border-b border-line px-1 py-1" aria-label="row" />
                {table.columns.map((col, i) => (
                  <th key={i} className="border-b border-line px-1.5 py-1">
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
              {table.rows.map((row, ri) => {
                const isSample = ri < table.sampleCount
                return (
                  <tr
                    key={ri}
                    className="border-b border-line/50 last:border-0"
                    style={
                      playing && isSample
                        ? {
                            animation: `d-row-pop 0.5s ease-out both`,
                            animationDelay: `${ROW_DELAYS[ri % ROW_DELAYS.length]}s`,
                          }
                        : undefined
                    }
                  >
                    <td className="px-1 py-1.5">
                      {isSample && (
                        <span className="rounded border border-line px-1 font-mono text-[8px] text-neutral-500">
                          SAMPLE
                        </span>
                      )}
                    </td>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className={`px-1.5 py-1.5 font-mono text-[11px] ${
                          table.columns[ci].meterId && activeMeter === table.columns[ci].meterId
                            ? 'text-accent'
                            : 'text-neutral-200'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                )
              })}
              {Array.from({ length: 3 }, (_, i) => (
                <tr key={`blank-${i}`} className="border-b border-line/40 last:border-0">
                  <td className="px-1 py-1.5" />
                  {table.columns.map((_, ci) => (
                    <td key={ci} className="px-1.5 py-1.5 font-mono text-[11px] text-neutral-700">
                      ·
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
