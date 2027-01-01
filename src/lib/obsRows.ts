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

  /** Validate numeric entries before allowing them into calculations or plots. */
  const validationByIndex: Array<Record<string, string>> = rows.map((raw) => {
    const errors: Record<string, string> = {}
    for (const col of columns) {
      if (!col.input) continue
      const text = (raw[col.key] ?? '').trim()
      if (text === '') continue
      const value = Number(text)
      if (!Number.isFinite(value)) errors[col.key] = 'Enter a valid number.'
      else if (value < (col.min ?? 0)) errors[col.key] = `Must be at least ${col.min ?? 0}.`
      else if (col.max !== undefined && value > col.max) errors[col.key] = `Above the experiment limit (${col.max}). Check the reading and units.`
    }
    return errors
  })

  const hasInvalidRows = validationByIndex.some((errors) => Object.keys(errors).length > 0)

  /** Only complete, in-range rows are exposed to formulas and plots. */
  const completeSnapshot: ObsRow[] = rows
    .map((raw, ri) => {
      const row: ObsRow = {}
      let complete = true
      for (const col of columns) {
        if (!col.input) continue
        const text = (raw[col.key] ?? '').trim()
        if (text === '' || validationByIndex[ri][col.key]) { complete = false; break }
        row[col.key] = Number(text)
      }
      return complete ? row : null
    })
    .filter((r): r is ObsRow => r !== null)

  /** Per-row derived values; invalid or incomplete rows never reach compute functions. */
  const computedByIndex: Array<ObsRow | undefined> = rows.map((raw, ri) => {
    const row: ObsRow = {}
    for (const col of columns) {
      if (!col.input) continue
      const text = (raw[col.key] ?? '').trim()
      if (text === '' || validationByIndex[ri][col.key]) return undefined
      row[col.key] = Number(text)
    }
    for (const col of columns) {
      if (col.input || !col.compute) continue
      const value = col.compute(row, completeSnapshot, crossRows)
      if (value !== null && Number.isFinite(value)) row[col.key] = value
    }
    return row
  })

  const completeRows = computedByIndex.filter((r): r is ObsRow => r !== undefined)

  return { rows, setCell, addRow, reset, completeRows, computedByIndex, validationByIndex, hasInvalidRows }
}

/** Display value for a cell: raw input text, or computed formatted. */
export function cellDisplay(col: TableColumn, raw: RawRow, computedRow: ObsRow | undefined): string {
  if (col.input) return raw[col.key] ?? ''
  const v = computedRow?.[col.key]
  if (v === undefined) return '·'
  return v.toFixed(col.fmt ?? 1)
}
