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

/** Photo pixel space — all bench photos are 1200×800. */
const IMG_W = 1200
const IMG_H = 800
const TAG_R = 27

/**
 * Slot A realistic view: the instrument photo rendered INLINE (an <img>-
 * loaded SVG cannot fetch external resources, so no wrapper files).
 * When the photo carries no baked letters (`photo.tags`), badge sticker
 * tags are drawn onto the inline render from the marker positions.
 * Invisible HTML hotspots sit on top for the badge ↔ callout highlight.
 */
export function InstrumentPhoto({ photo, active, onBadge, fallback, instrumentId }: InstrumentPhotoProps) {
  const [srcIndex, setSrcIndex] = useState(0)
  const loaded = srcIndex < photo.srcs.length

  return (
    <div className="relative">
      {loaded ? (
        <div className="relative overflow-hidden rounded-md border border-line bg-neutral-100">
          <svg viewBox={`0 0 ${IMG_W} ${IMG_H}`} className="block h-auto w-full" role="img" aria-label="Bench instrument">
            <image
              href={photo.srcs[srcIndex]}
              width={IMG_W}
              height={IMG_H}
              preserveAspectRatio="xMidYMid slice"
              onError={() => setSrcIndex((i) => i + 1)}
            />
            {photo.tags &&
              photo.markers.map((m) => {
                const cx = (m.x / 100) * IMG_W
                const cy = (m.y / 100) * IMG_H
                return (
                  <g key={m.badge}>
                    <circle cx={cx} cy={cy} r={TAG_R} fill="#ffffff" fillOpacity="0.95" stroke="#111111" strokeWidth="1.5" />
                    <text
                      x={cx}
                      y={cy + 10}
                      textAnchor="middle"
                      fontFamily="Arial, Helvetica, sans-serif"
                      fontWeight="bold"
                      fontSize="30"
                      fill="#111111"
                    >
                      {m.badge}
                    </text>
                  </g>
                )
              })}
          </svg>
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
                {/* visible only while selected: thin accent ring over the letter */}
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
