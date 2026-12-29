import { useState } from 'react'
import type { InstrumentPhoto as PhotoDef } from '../../data/types'

interface InstrumentPhotoProps {
  photo: PhotoDef
  active: string | null
  onBadge: (badge: string) => void
  /** Line-schematic fallback rendered while no photo file exists. */
  fallback: React.ReactNode
  instrumentId: string
}

/**
 * Slot A realistic view: a photo of the actual bench instrument with
 * lettered badge markers on top. Drop the photo into
 * public/images/instruments/ (see README there) and it replaces the
 * line schematic automatically — markers are %-positioned for retuning.
 */
export function InstrumentPhoto({ photo, active, onBadge, fallback, instrumentId }: InstrumentPhotoProps) {
  const [srcIndex, setSrcIndex] = useState(0)
  const loaded = srcIndex < photo.srcs.length

  return (
    <div className="relative">
      {loaded ? (
        <div className="relative overflow-hidden rounded-md border border-line bg-neutral-100">
          <img
            src={photo.srcs[srcIndex]}
            alt="Bench instrument"
            loading="lazy"
            onError={() => setSrcIndex((i) => i + 1)}
            className="block h-auto w-full"
          />
          {photo.markers.map((m) => {
            const isActive = active === m.badge
            return (
              <button
                key={m.badge}
                type="button"
                aria-label={`Callout ${m.badge}`}
                aria-pressed={isActive}
                onClick={() => onBadge(m.badge)}
                style={{ left: `${m.x}%`, top: `${m.y}%` }}
                className={[
                  'absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border font-mono text-[11px] shadow-[0_1px_6px_rgb(0_0_0/0.55)] transition-colors duration-150',
                  isActive
                    ? 'border-accent bg-accent font-semibold text-bench'
                    : 'border-white/70 bg-black/60 text-white hover:border-accent hover:text-accent',
                ].join(' ')}
              >
                {m.badge}
              </button>
            )
          })}
        </div>
      ) : (
        <div>
          {fallback}
          <p className="mt-2 rounded border border-dashed border-line px-2 py-1 text-center font-mono text-[9px] tracking-wide text-neutral-600">
            PHOTO PENDING → public/images/instruments/{instrumentId}.jpg
          </p>
        </div>
      )}
    </div>
  )
}
