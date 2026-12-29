import { useState } from 'react'
import type { Flashcard } from '../../data/types'

function Card({ card }: { card: Flashcard }) {
  const [flipped, setFlipped] = useState(false)
  const border = card.trap ? 'border-trap/70' : 'border-line'
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      className="flip-scene h-44 w-full cursor-pointer text-left"
    >
      <div className={`flip-inner h-full w-full ${flipped ? 'flip-inner-flipped' : ''}`}>
        {/* front — question */}
        <div className={`flip-face flex flex-col rounded-lg border ${border} bg-panel p-3`}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-accent">Q</span>
            {card.trap && <span className="font-mono text-[10px] font-semibold text-trap">[TRAP]</span>}
          </div>
          <p className="mt-2 text-sm leading-snug text-neutral-100">{card.q}</p>
          <span className="mt-auto font-mono text-[9px] text-neutral-600">TAP TO FLIP</span>
        </div>
        {/* back — answer + formula */}
        <div className={`flip-face flip-back flex flex-col rounded-lg border ${border} ${card.trap ? 'bg-trap/5' : 'bg-panel'} p-3`}>
          <span className="font-mono text-[10px] text-neutral-500">A</span>
          <p className="mt-1.5 text-[12.5px] leading-snug text-neutral-300">{card.a}</p>
          {card.formula && (
            <code className="mt-auto block rounded border border-line bg-bench px-2 py-1 font-mono text-[11px] text-accent">
              {card.formula}
            </code>
          )}
        </div>
      </div>
    </button>
  )
}

/** Slot C: flip flashcards. Amber border marks the [TRAP] cards. */
export function FlashcardGrid({ cards }: { cards: Flashcard[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, i) => (
        <Card key={i} card={card} />
      ))}
    </div>
  )
}
