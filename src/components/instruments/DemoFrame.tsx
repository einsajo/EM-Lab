import { useState } from 'react'
import type { ReactNode } from 'react'

interface DemoFrameProps {
  title: string
  /** Subtitles synced to the 8s demo loop: [phase 1, phase 2]. */
  captions: [string, string]
  children: ReactNode
}

/**
 * Slot B panel: auto-playing bench demo with subtitles, a loop progress
 * bar, and a replay control. Replay remounts the SVG, restarting all
 * CSS animations (captions included).
 */
export function DemoFrame({ title, captions, children }: DemoFrameProps) {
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
      <div key={runId}>
        <div
          onClick={() => setRunId((k) => k + 1)}
          title="Click to replay"
          className="cursor-pointer p-3 pb-1"
        >
          {children}
        </div>
        {/* subtitles — synced to the demo loop phases */}
        <div className="relative mx-3 mb-2 h-9">
          <p
            className="absolute inset-x-0 top-0 font-mono text-[10px] leading-snug text-neutral-300"
            style={{ animation: 'd-cap-a 12s linear 1 forwards' }}
          >
            <span className="mr-1.5 text-accent">»</span>
            {captions[0]}
          </p>
          <p
            className="absolute inset-x-0 top-0 font-mono text-[10px] leading-snug text-neutral-300 opacity-0"
            style={{ animation: 'd-cap-b 12s linear 1 forwards' }}
          >
            <span className="mr-1.5 text-accent">»</span>
            {captions[1]}
          </p>
        </div>
        {/* loop progress */}
        <div className="h-0.5 w-full bg-line/60">
          <div
            className="h-full w-full origin-left bg-accent/60"
            style={{ animation: 'd-progress 12s linear 1 forwards' }}
          />
        </div>
      </div>
    </section>
  )
}
