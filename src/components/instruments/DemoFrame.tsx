import { useState } from 'react'
import type { ReactNode } from 'react'

interface DemoFrameProps {
  title: string
  children: ReactNode
}

/**
 * Slot B panel: auto-playing bench demo with a replay control.
 * Replay remounts the SVG, restarting every CSS animation.
 */
export function DemoFrame({ title, children }: DemoFrameProps) {
  const [runId, setRunId] = useState(0)
  return (
    <section className="overflow-hidden rounded-lg border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line px-3 py-1.5">
        <span className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
          B · {title}
        </span>
        <button
          type="button"
          onClick={() => setRunId((k) => k + 1)}
          className="cursor-pointer rounded border border-line px-2 py-0.5 font-mono text-[10px] text-neutral-400 transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          REPLAY
        </button>
      </div>
      <div key={runId} className="p-3">
        {children}
      </div>
    </section>
  )
}
