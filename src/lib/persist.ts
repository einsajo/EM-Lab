import { useEffect, useState } from 'react'

export function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw !== null ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function saveLS(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — ignore */
  }
}

/** useState mirrored to localStorage (bench-proof: survives page reloads). */
export function usePersistentState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => loadLS(key, fallback))
  useEffect(() => saveLS(key, value), [key, value])
  return [value, setValue] as const
}
