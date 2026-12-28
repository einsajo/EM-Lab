/**
 * Content model for EM-Lab.
 *
 * Per spec_phase1, the app is data-driven: every piece of engineering
 * content (instruments, machines, experiments) lives in src/data/ as typed
 * records, fully decoupled from the UI components that render them.
 */

/** The four machine families on the lab bench (spec_phase1 §4). */
export type MachineGroupId =
  | 'dc-machines'
  | 'transformer-1ph'
  | 'induction-machines'
  | 'synchronous-machines'

/**
 * A clickable terminal/pin on an interactive panel SVG.
 * `id` matches the panel marking a student sees on the bench
 * (e.g. "A1", "F1", "M", "U1"). SVG components position terminals
 * themselves; the data layer stays geometry-free.
 */
export interface Terminal {
  /** Panel marking, e.g. "A1", "Y1", "M". */
  id: string
  /** What the terminal belongs to, e.g. "Armature", "Shunt field". */
  winding: string
  /** Bench explanation shown when the terminal is tapped. */
  note: string
}

/** Red-pen margin callout: the practical "Why?" / lab trap. */
export interface LabTrap {
  /** Short margin-note heading. */
  title: string
  /** The trap and the reasoning behind it. */
  detail: string
}

/** A bench instrument (spec_phase1 §3). */
export interface Instrument {
  id: string
  name: string
  /** One-line bench summary shown in lists. */
  tagline: string
  /** Quick bench rules — scannable bullets, no paragraphs. */
  benchRules: string[]
  /** Red-pen "Why?" / lab trap card. */
  labTrap: LabTrap
  /** Clickable pins on the pencil SVG ([] where the instrument has none). */
  terminals: Terminal[]
}

/** One machine inside a machine group (spec_phase1 §4). */
export interface Machine {
  id: string
  name: string
  /** Panel terminal board; terminals explain winding + bench hookup. */
  terminals: Terminal[]
  /** The critical lab trap for this machine. */
  labTrap: LabTrap
}

/** A family of machines sharing a bench panel style. */
export interface MachineGroup {
  id: MachineGroupId
  title: string
  machines: Machine[]
}

/** A syllabus experiment. Phase 1 ships placeholders only. */
export interface Experiment {
  /** Record-book serial number (1–13). */
  sNo: number
  id: string
  title: string
  machineGroup: MachineGroupId
  /** Every experiment is a Phase 2 build; kept as data so the index is real. */
  status: 'phase-2'
}
