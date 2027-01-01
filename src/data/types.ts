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

/** A syllabus experiment: active with full 5-slot content, or Phase 2 placeholder. */
export interface Experiment {
  /** Record-book serial number. */
  sNo: number
  id: string
  title: string
  machineGroup: MachineGroupId
  status: 'phase-2' | 'active'
  /** Sub-toggle parts (e.g. "Part A: OCC" | "Part B: Load Test"). */
  parts?: Array<{ id: string; label: string }>
}

/* ---- Experiments module (5-slot architecture) ---- */

/** Slot 1 — machine specs & limits. */
export interface MachineSpecs {
  /** ON NAMEPLATE rows. */
  nameplate: Array<{ label: string; value: string }>
  /** CALCULATE / MEASURE FIRST rows. */
  measureFirst: Array<{ label: string; value: string }>
  /** Amber STOP LIMIT bar text. */
  stopLimit: string
}

/** A row of entered readings, keyed by column key. */
export type ObsRow = Record<string, number>

/** Slot 2 — observation table column; input cells or computed live. */
export interface TableColumn {
  /** Key used to store/compute the value ("if", "eo", "vt", ...). */
  key: string
  header: string
  /** Tap-link to the circuit meter. */
  meterId?: string
  /** true → student types the reading; false/absent → computed. */
  input?: boolean
  /** Plausible operating range for this experiment's measured input. */
  min?: number
  max?: number
  /** Live computation from a complete row (null when not computable).
   *  `ownRows` = every complete row in this table (e.g. %Reg needs the
   *  no-load row); `crossRows` = complete rows of sibling parts, keyed
   *  by part id (e.g. Swinburne's Wc needs Part C's Ra). */
  compute?: (row: ObsRow, ownRows: ObsRow[], crossRows?: Record<string, ObsRow[]>) => number | null
  /** Decimal places for computed display (default 1). */
  fmt?: number
}

export interface ObsTable {
  columns: TableColumn[]
  /** Number of editable rows offered initially. */
  rowCount: number
}

/** Slot 3 — one procedure action + its engineering logic. */
export interface ProcedureStep {
  bench: string
  why: string
}

/** Slot 4 — one formula; live result when computable from entered readings. */
export interface CalcItem {
  formula: string
  /** Live evaluation from entered rows (last complete row + cross-part rows). */
  compute?: (ctx: { rows: ObsRow[]; allRows: Record<string, ObsRow[]> }) => string | null
}

export interface CalcBlock {
  items: CalcItem[]
  /** Physical meaning + viva/calculation traps (WHY? side). */
  why: string[]
}

/** Slot 5 — graph reference + optional live plot from entered readings. */
export interface GraphDef {
  id: string
  title: string
  why: string[]
  /** Live plot: panels of series mapped from table column keys. */
  live?: Array<{
    x: string
    xLabel: string
    series: Array<{ key: string; label: string }>
  }>
  /** Parametric graph computed from entered readings (registry: PARAM_GRAPHS). */
  paramId?: string
  /** One-line live readout above reference graphs (single-point tests). */
  liveNote?: (allRows: Record<string, ObsRow[]>) => string | null
}

/** Full 5-slot content for one experiment part. */
export interface ExperimentContent {
  specs: MachineSpecs
  /** Key into the experiment CIRCUITS registry. */
  circuitId: string
  table: ObsTable
  procedure: ProcedureStep[]
  calculations: CalcBlock
  graph: GraphDef
}

/* ---- Machines module (4-Block Workbench layout) ---- */

/** All parts of an experiment + optional shared Slot 4/5 (TF-1 style). */
export interface ExperimentModule {
  parts: Record<string, ExperimentContent>
  sharedCalcGraph?: { calculations: CalcBlock; graph: GraphDef }
}

export type MachineMode = 'motor' | 'generator'

/** Block 1 spec strip: updates with the selected pill. */
export interface MachineSpec {
  winding: string
  behavior: string
  use: string
}

/** One selectable circuit inside a machine group. */
export interface MachineCircuitDef {
  /** Key into the CIRCUITS registry (src/components/machines/circuits). */
  component: string
  label: string
  spec: MachineSpec
  /** One-liner under the principle panel (induction variants). */
  note?: string
}

/** Block 2: one core part, one crisp technical line. */
export interface MachinePart {
  name: string
  line: string
}

/** Block 3: monospace formula tile + 1-line variable key. */
export interface MachineEquation {
  formula: string
  key: string
  /** 'dc-mode' → formula switches between motor and generator forms. */
  dynamic?: 'dc-mode'
}

export interface MachineSelector {
  /** DC Machines adds the Motor ↔ Generator toggle. */
  kind: 'pills' | 'pills+mode-toggle'
  options: Array<{ id: string; label: string }>
}

/** A machine family rendered as the 4-Block Workbench layout. */
export interface MachineModule {
  id: MachineGroupId
  title: string
  selector: MachineSelector
  circuits: Record<string, MachineCircuitDef>
  /** Block 2 — exactly 4 core parts. */
  parts: MachinePart[]
  /** Block 3 — key equations. */
  equations: MachineEquation[]
  /** Block 4 — losses chips. */
  losses: string[]
  /** Block 4 — pre-flight checklist (session reset). */
  preflight: string[]
  /** Block 4 — amber lab traps. */
  traps: string[]
}
