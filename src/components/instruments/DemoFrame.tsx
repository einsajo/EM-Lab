import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

interface DemoFrameProps {
  title: string
  /** Subtitles synced to the 12s demo run: [phase 1, phase 2]. */
  captions: [string, string]
  children: ReactNode
}

/**
 * Slot B panel: play-on-click bench demo. No autoplay — a big
 * semi-transparent play triangle sits centered on the demo; the
 * animation runs once per click and holds its end state; the triangle
 * returns for a replay.
 */
export function DemoFrame({ title, captions, children }: DemoFrameProps) {
  const [runId, setRunId] = useState(0) // 0 = never played
  const [finished, setFinished] = useState(false)
  const showOverlay = runId === 0 || finished

  useEffect(() => {
    if (runId === 0) return
    const t = setTimeout(() => setFinished(true), 12300)
    return () => clearTimeout(t)
  }, [runId])

  const play = () => {
    setFinished(false)
    setRunId((k) => k + 1)
  }

  return (
    <section className="overflow-hidden rounded-lg border border-line bg-panel">
      <div className="border-b border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-neutral-500">
        B · {title}
      </div>
      <div key={runId} className={runId === 0 ? 'demo-paused' : ''}>
        <div className="relative p-3 pb-1">
          {children}
          {showOverlay && (
            <button
              type="button"
              onClick={play}
              aria-label="Play demo"
              className="absolute inset-0 grid cursor-pointer place-items-center"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full border border-white/30 bg-black/45 backdrop-blur-[2px] transition-colors duration-150 hover:bg-black/65">
                <svg width="20" height="24" viewBox="0 0 20 24" className="ml-1 fill-white/80" aria-hidden="true">
                  <path d="M2 1 L19 12 L2 23 Z" />
                </svg>
              </span>
            </button>
          )}
        </div>
        {/* subtitles — synced to the demo run phases */}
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
        {/* run progress */}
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
