import { useCallback, useEffect, useState } from 'react'
import type { ObsRow, TableColumn } from '../data/types'

/** Raw entered strings per row (preserves in-progress typing). */
export type RawRow = Record<string, string>

const emptyRow = (): RawRow => ({})

function load(key: string, rowCount: number): RawRow[] {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const rows = JSON.parse(raw) as RawRow[]
      if (Array.isArray(rows) && rows.length > 0) return rows
    }
  } catch {
    /* ignore */
  }
  return Array.from({ length: rowCount }, emptyRow)
}

/**
 * Editable observation rows persisted in localStorage per experiment part.
 * Students type real bench readings; computed columns and plots follow live.
 */
export function useObservationRows(
  storageKey: string,
  rowCount: number,
  columns: TableColumn[],
  crossRows?: Record<string, ObsRow[]>,
) {
  const [rows, setRows] = useState<RawRow[]>(() => load(storageKey, rowCount))

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(rows))
    } catch {
      /* ignore */
    }
  }, [storageKey, rows])

  const setCell = useCallback((ri: number, key: string, value: string) => {
    setRows((cur) => cur.map((r, i) => (i === ri ? { ...r, [key]: value } : r)))
  }, [])

  const addRow = useCallback(() => setRows((cur) => [...cur, emptyRow()]), [])
  const reset = useCallback(() => setRows(Array.from({ length: rowCount }, emptyRow)), [rowCount])

  /** Numeric view of complete raw rows (inputs only), for cross-row compute. */
  const completeSnapshot: ObsRow[] = rows
    .map((raw) => {
      const row: ObsRow = {}
      let ok = true
      for (const col of columns) {
        if (!col.input) continue
        const v = parseFloat(raw[col.key] ?? '')
        if (raw[col.key] === undefined || raw[col.key] === '' || !Number.isFinite(v)) {
          ok = false
          break
        }
        row[col.key] = v
      }
      return ok ? row : null
    })
    .filter((r): r is ObsRow => r !== null)

  /** Per-raw-row computed values, aligned to `rows` (undefined until complete). */
  const computedByIndex: Array<ObsRow | undefined> = rows.map((raw) => {
    const row: ObsRow = {}
    for (const col of columns) {
      if (!col.input) continue
      const v = parseFloat(raw[col.key] ?? '')
      if (raw[col.key] === undefined || raw[col.key] === '' || !Number.isFinite(v)) {
        return undefined
      }
      row[col.key] = v
    }
    for (const col of columns) {
      if (col.input || !col.compute) continue
      const v = col.compute(row, completeSnapshot, crossRows)
      if (v !== null) row[col.key] = v
    }
    return row
  })

  /** Rows where every input column holds a finite number, as numbers. */
  const completeRows = computedByIndex.filter((r): r is ObsRow => r !== undefined)

  return { rows, setCell, addRow, reset, completeRows, computedByIndex }
}

/** Display value for a cell: raw input text, or computed formatted. */
export function cellDisplay(col: TableColumn, raw: RawRow, computedRow: ObsRow | undefined): string {
  if (col.input) return raw[col.key] ?? ''
  const v = computedRow?.[col.key]
  if (v === undefined) return '·'
  return v.toFixed(col.fmt ?? 1)
}
