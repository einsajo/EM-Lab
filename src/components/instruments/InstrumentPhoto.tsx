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
 * Slot A realistic view: a pre-marked photo of the actual bench
 * instrument (the A/B/C/D letters are baked into the image — see
 * PHOTO_GUIDE.md). The app adds invisible tap hotspots over each letter
 * so the badge ↔ callout highlight still works; the selected letter gets
 * a thin accent ring.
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
                className="absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
              >
                {/* visible only while selected: thin accent ring over the baked letter */}
                <span
                  className={`block h-full w-full rounded-full border-2 transition-all duration-150 ${
                    isActive
                      ? 'border-accent shadow-[0_0_10px_rgb(233_216_166/0.7)]'
                      : 'border-transparent hover:border-accent/50'
                  }`}
                />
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
