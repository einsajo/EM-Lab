import { useRef, useState } from 'react'
import type { Flashcard } from '../../data/types'

const FACE =
  'rounded-xl border bg-gradient-to-br from-[#26313d] via-[#1d2732] to-[#151c24] shadow-[0_16px_36px_rgb(0_0_0/0.34)]'

function DeckCard({ card, flipped, onFlip }: { card: Flashcard; flipped: boolean; onFlip: () => void }) {
  const border = card.trap ? 'border-trap/70' : 'border-line'
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-pressed={flipped}
      className="flip-scene absolute inset-0 w-full cursor-pointer text-left"
    >
      <div className={`flip-inner h-full w-full ${flipped ? 'flip-inner-flipped' : ''}`}>
        {/* front — question */}
        <div className={`flip-face flex flex-col p-4 ${FACE} ${border}`}>
          <span className="font-mono text-[10px] text-accent">Q</span>
          <p className="mt-2 text-[15px] leading-snug text-neutral-100">{card.q}</p>
          <span className="mt-auto font-mono text-[9px] text-neutral-400">TAP TO FLIP · SWIPE OR ARROWS FOR NEXT</span>
        </div>
        {/* back — answer + formula */}
        <div
          className={`flip-face flip-back flex flex-col p-4 ${FACE} ${border} ${
            card.trap ? 'from-amber-950/50' : ''
          }`}
        >
          <span className="font-mono text-[10px] text-neutral-500">A</span>
          <p className="mt-1.5 text-[13px] leading-snug text-neutral-300">{card.a}</p>
          {card.formula && (
            <code className="mt-auto block rounded border border-line bg-black/80 px-2 py-1 font-mono text-[11px] text-accent">
              {card.formula}
            </code>
          )}
        </div>
      </div>
    </button>
  )
}

function Arrow({ dir, disabled, onClick }: { dir: -1 | 1; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === -1 ? 'Previous card' : 'Next card'}
      className={[
        'grid h-9 w-9 cursor-pointer place-items-center rounded-full border transition-colors duration-150',
        disabled
          ? 'cursor-default border-line/50 text-neutral-700'
          : 'border-line text-neutral-300 hover:border-accent hover:text-accent',
      ].join(' ')}
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        {dir === -1 ? (
          <path d="M10 3 L5 8 L10 13" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M6 3 L11 8 L6 13" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  )
}

/**
 * Slot C: flashcards as a stacked deck — [TRAP] card sits at the bottom.
 * Tap flips; arrows (desktop), arrow keys, or side swipe change cards.
 */
export function FlashcardDeck({ cards }: { cards: Flashcard[] }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const touchX = useRef<number | null>(null)

  const go = (dir: 1 | -1) => {
    setIndex((i) => Math.min(cards.length - 1, Math.max(0, i + dir)))
    setFlipped(false)
  }

  return (
    <div className="mx-auto max-w-md">
      <div
        role="group"
        aria-label={`Flashcards, card ${index + 1} of ${cards.length}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(-1)
          if (e.key === 'ArrowRight') go(1)
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (dx <= -50) go(1)
          else if (dx >= 50) go(-1)
          touchX.current = null
        }}
        className="relative h-48 focus:outline-none"
      >
        {/* cards peeking behind the top of the deck */}
        {index + 2 < cards.length && (
          <div className="absolute inset-0 translate-y-3 scale-[0.94] rounded-lg border border-line/70 bg-gradient-to-br from-[#202a35] to-[#151c24]" />
        )}
        {index + 1 < cards.length && (
          <div className="absolute inset-0 translate-y-1.5 scale-[0.97] rounded-lg border border-line bg-gradient-to-br from-[#25313d] to-[#19222c]" />
        )}
        <DeckCard key={index} card={cards[index]} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <Arrow dir={-1} disabled={index === 0} onClick={() => go(-1)} />
        <span className="font-mono text-[11px] tracking-[0.2em] text-neutral-500">
          {String(index + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
        </span>
        <Arrow dir={1} disabled={index === cards.length - 1} onClick={() => go(1)} />
      </div>
    </div>
  )
}
