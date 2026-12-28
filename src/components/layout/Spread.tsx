import type { ReactNode } from 'react'
import { SpineStitches } from '../svg/SpineStitches'

interface SpreadProps {
  /** Diagram side — unruled paper (vision.md). */
  left: ReactNode
  /** Notes side — ruled paper with the red margin line. */
  right: ReactNode
  /** Hand-written page label at the bottom corner. */
  pageLabel: string
}

/**
 * One open spread of the record book.
 * Desktop: two pages side by side with a stitched spine.
 * Mobile: single column — diagram page first, ruled notes below.
 */
export function Spread({ left, right, pageLabel }: SpreadProps) {
  return (
    <div className="relative grid overflow-hidden rounded-xl shadow-[0_18px_50px_rgb(0_0_0/0.45)] ring-1 ring-black/30 lg:grid-cols-2">
      {/* Left page — unruled diagram paper */}
      <section className="plain-paper relative min-h-[42vh] px-5 py-6 sm:px-8 sm:py-8 lg:min-h-[78vh] lg:px-9">
        {left}
      </section>

      {/* Spine — desktop only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-10 -translate-x-1/2 lg:block"
      >
        <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-[linear-gradient(to_right,transparent,rgb(60_45_25/0.28)_45%,rgb(60_45_25/0.28)_55%,transparent)]" />
        <SpineStitches className="absolute inset-y-3 left-1/2 h-[calc(100%-1.5rem)] w-4 -translate-x-1/2 text-pencil-soft" />
      </div>

      {/* Right page — ruled notes with red margin */}
      <section className="notes-paper relative min-h-[42vh] border-t border-paper-shadow px-5 py-6 pl-12 sm:px-8 sm:py-8 sm:pl-14 lg:min-h-[78vh] lg:border-l lg:border-t-0">
        {right}
      </section>

      <span className="pointer-events-none absolute bottom-2 right-4 font-hand text-lg text-pencil-soft">
        {pageLabel}
      </span>
    </div>
  )
}
