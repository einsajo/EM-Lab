import type { SectionId } from './types'

/** One front-desk objective card on the Cover. */
export interface CoverObjective {
  /** Small mono tag, e.g. "IN THE LAB". */
  tag: string
  /** Accent family: cyan → lab bench, amber → placement focus. */
  accent: 'lab' | 'placement'
  title: string
  /** Terse objective bullets (B.Tech register, no paragraphs). */
  points: string[]
  /** Workbench section this card deep-links into. */
  target: SectionId
  /** Button label inside the card. */
  cta: string
}

/**
 * Front-desk objectives: route lab students to Experiments and
 * placement-focused revision to Machines.
 */
export const COVER_OBJECTIVES: CoverObjective[] = [
  {
    tag: 'IN THE LAB',
    accent: 'lab',
    title: 'Pre-lab prep & exam revision',
    points: [
      'Bench instruments: schematics, demos, flashcards',
      '13 syllabus experiments, indexed by machine type',
      'Red-pen traps before they cost you a viva mark',
    ],
    target: 'experiments',
    cta: 'Enter Experiments',
  },
  {
    tag: 'PLACEMENTS',
    accent: 'placement',
    title: 'Interview & industrial viva prep',
    points: [
      'Machine terminal boards & wiring traps',
      'The "why" behind every connection',
      'Built for industrial electrical job interviews',
    ],
    target: 'machines',
    cta: 'Enter Machines',
  },
]
