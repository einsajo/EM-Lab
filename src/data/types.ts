/**
 * Content model for EM-Lab (Cover + Workbench architecture, see vision.md).
 *
 * The app is data-driven: all engineering content lives in src/data/ as
 * typed records, decoupled from the UI components that render it.
 * Copy rules: B.Tech engineering level, terse bullets, no paragraphs.
 */

/** The four machine families on the lab bench. */
export type MachineGroupId =
  | 'dc-machines'
  | 'transformer-1ph'
  | 'induction-machines'
  | 'synchronous-machines'

/** The three workbench sections (primary tabs). */
export type SectionId = 'experiments' | 'instruments' | 'machines'

/**
 * One lettered callout on an instrument schematic (Slot A).
 * `badge` matches the letter rendered on the SVG diagram; tapping the
 * badge or this row highlights both in cyan.
 */
export interface Callout {
  /** Badge letter on the schematic: "A", "B", "C", ... */
  badge: string
  /** Part name, e.g. "COM", "M–C Shorting Link". */
  title: string
  /** 1–2 line functional note at B.Tech level. */
  detail: string
}

/** A flip flashcard (Slot C). `trap` cards get the amber border. */
export interface Flashcard {
  /** Front of card — a bench/viva question. */
  q: string
  /** Back of card — 1–2 line answer. */
  a: string
  /** Key formula in plain engineering notation, e.g. "Ia = (V − Eb)/Ra". */
  formula?: string
  /** Amber [TRAP] card when true. */
  trap?: boolean
}

/** Alternate callout set, e.g. Starters: DC 3-Pt/4-Pt vs AC Star-Delta. */
export interface InstrumentVariant {
  id: string
  label: string
  callouts: Callout[]
  /** Realistic photo for this variant (optional until uploaded). */
  photo?: InstrumentPhoto
}

/**
 * Position of a baked-in letter on a pre-marked instrument photo, in
 * percent of the image box (0–100). The app places an invisible tap
 * hotspot there (selection shows a thin accent ring). Tuned per
 * uploaded photo (public/images/instruments/).
 */
export interface PhotoMarker {
  badge: string
  x: number
  y: number
}

/** Realistic photo slot for Slot A. Falls back to the line schematic. */
export interface InstrumentPhoto {
  /** Candidate files under public/images/instruments/ (tried in order). */
  srcs: string[]
  markers: PhotoMarker[]
  /**
   * True → the photo has NO baked letters; the component draws badge
   * sticker tags from `markers` onto the inline render.
   * False/absent → letters are already baked into the photo itself.
   */
  tags?: boolean
}

/** A bench instrument (Instruments module). */
export interface Instrument {
  id: string
  /** Sub-tab label, e.g. "Ammeter". */
  name: string
  /** Movement/type qualifier, e.g. "MC & MI". */
  sub: string
  /** One-line purpose in plain words for first-year users. */
  purpose: string
  /** Key into the Slot B demo registry (src/components/svg/demos). */
  demoId: string
  /** Mono header of the Slot B demo panel, e.g. "RANGE SELECTION". */
  demoTitle: string
  /** Slot B subtitles, synced to the demo loop: [phase 1, phase 2]. */
  demoCaptions: [string, string]
  /** Realistic photo for Slot A (optional until uploaded). */
  photo?: InstrumentPhoto
  /** Slot A callouts (badge letters must match the schematic SVG). */
  callouts: Callout[]
  /** Sub-toggle for instruments with two bench variants (Starters). */
  variants?: InstrumentVariant[]
  /** Slot C flip flashcards. */
  flashcards: Flashcard[]
}

/** A syllabus experiment. Ships as a Phase 2 placeholder. */
export interface Experiment {
  /** Record-book serial number (1–13). */
  sNo: number
  id: string
  title: string
  machineGroup: MachineGroupId
  status: 'phase-2'
}

/* ---- Machines module (PR #3 data, kept from the Phase 1 scaffold) ---- */

/** A terminal on a machine panel board (Machines module, PR #3). */
export interface Terminal {
  id: string
  winding: string
  note: string
}

/** Amber lab-trap note attached to a machine. */
export interface LabTrap {
  title: string
  detail: string
}

export interface Machine {
  id: string
  name: string
  terminals: Terminal[]
  labTrap: LabTrap
}

export interface MachineGroup {
  id: MachineGroupId
  title: string
  machines: Machine[]
}
