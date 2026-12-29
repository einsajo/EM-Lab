import type { SectionId } from './types'

/** One front-desk objective card on the Cover. */
export interface CoverObjective {
  /** Colored card heading, e.g. "IN THE LAB". */
  tag: string
  /** Accent family: cyan → lab bench, amber → placement focus. */
  accent: 'lab' | 'placement'
  /** Short, punchy marketing bullets — no numbers, no paragraphs. */
  points: string[]
  /** Workbench section this card deep-links into. */
  target: SectionId
  /** Button label inside the card. */
  cta: string
}

/**
 * Front-desk objectives: route lab students to Experiments and
 * placement-interview aspirants to Machines.
 */
export const COVER_OBJECTIVES: CoverObjective[] = [
  {
    tag: 'IN THE LAB',
    accent: 'lab',
    points: [
      'Bench instruments — schematics, demos, flashcards',
      'Every syllabus experiment, indexed by machine',
      'Viva traps before they cost you marks',
    ],
    target: 'experiments',
    cta: 'Enter Experiments',
  },
  {
    tag: 'PLACEMENT INTERVIEW PREP',
    accent: 'placement',
    points: [
      'Machine terminal boards & wiring traps',
      'The why behind every connection',
      'Interview-grade answers, zero textbook fat',
    ],
    target: 'machines',
    cta: 'Enter Machines',
  },
]
