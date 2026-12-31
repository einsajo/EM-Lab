# Phase 1 Specification: Cover, Workbench Shell & Instruments Module

## Tech Stack
- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS v4 (workbench tokens in `src/index.css`)
- **Graphics:** Custom interactive React SVG components (white schematic lines on black)
- **Architecture:** Data-driven. All engineering content lives in `src/data/`
  (`instruments.ts`, `machines.ts`, `experiments.ts`, `groups.ts`), decoupled from UI.

## Design Tokens
- Background `#0f1216` (dark slate, not void black), borders 1px `#262c36`, panels `#161a20`; root font 112.5% for readability
- Active/selected `#22d3ee` (cyan), lab traps `#f59e0b` (amber)
- Cover paper: unruled cream `#f6f1e5`, ink `#1c1917`
- Fonts: Inter + JetBrains Mono. Transitions ~150–250ms.

## Scope of Phase 1

### 1. Cover Page (front desk + marketing face)
- Yellowish, realistically aged record paper — no margins, no ruling lines.
- Centered: **Electrical Machines Lab** / sub-heading **Helper**.
- **Objectives block** (front desk): two tappable cards —
  *IN THE LAB* (pre-lab prep & exam revision) → deep-links to **Experiments**;
  *PLACEMENTS* (interview & industrial viva prep) → deep-links to **Machines**.
- Flip into the Workbench via the **Flip →** button **or a tap anywhere on the page**;
  subtle top-left back icon in the Workbench header.
- Objectives content lives in `src/data/cover.ts`.

### 2. Workbench Shell
- Pure black UI; sticky header with back-to-cover icon + 3 primary tabs:
  **Experiments (default) · Instruments · Machines**.
- **Experiments tab:** 4 category sub-tabs (DC Machines, Transformers, Induction Machines,
  Synchronous Machines). Selecting a category opens a clean list of its syllabus experiments
  from `src/data/experiments.ts`, each labeled `PHASE 2`.
- **Machines tab:** 4 families in the 4-Block Workbench layout —
  Block 1 (type selector pills + circuit SVG with exact lab terminal markings and
  corner I/O spec strips — ELECTRICAL INPUT · V·IL / MECHANICAL OUTPUT · T·ω etc.;
  DC adds a Motor ↔ Gen toggle that flips the strips and the Eb/Eg equation;
  Induction shows a working-principle flowchart — what "induction" means — instead
  of a circuit), Block 2 (2×2 core-part cards), Block 3 (monospace equation tiles),
  Block 4 (losses chips, bulleted pre-flight safety list, amber lab-trap box).

### 3. Instruments Module (7 sub-tabs)
Scrollable sub-tab rail: **Ammeter, Voltmeter, Wattmeter, Tachometer, Rheostat, Variac, Starters**.
Every instrument renders the exact 3-slot layout:

- **Slot A — Bench View + Callouts:** realistic **pre-marked** photo of the actual
  instrument — the A/B/C/D letters are baked into the image (see
  `public/images/instruments/PHOTO_GUIDE.md`). The app lays invisible tap hotspots over
  each letter; tapping a letter or its callout row highlights both (thin accent ring on
  the letter). Until a photo exists, the white-line schematic SVG renders in its place.
  Starters carries a sub-toggle (**DC 3-Pt/4-Pt | AC Star-Delta**) switching view + callouts.
- **Slot B — Bench Demo:** play-on-click SVG animation (no autoplay) — a big
  semi-transparent play triangle centered on the demo starts a single run that
  holds its end state; triangle returns for replay. Synced subtitles
  (`demoCaptions` in data) + run progress bar.
- **Slot C — Flashcard Deck:** cards stacked, not queued — tap flips, side arrows / arrow
  keys / swipe go next/prev; the [TRAP] card (amber border only, no label) sits at the
  bottom of the deck. Faces use a black gradient for a floating look.

#### Instrument content
1. **Ammeter (MC & MI):** COM, 5A/10A pins (Rsh), scale law (MC θ ∝ I, MI θ ∝ I²), dial
   symbol. Demo: 5A pin reads 3.2 A; 10A pin reads 3.2 × 2 = 6.4 A.
2. **Voltmeter (MC & MI):** COM, 150V/300V pins (Rse), scale law, zero-adjust screw.
   Demo: 230 V on 150V pin → amber OVERRANGE; on 300V pin → settles 230 V.
3. **Wattmeter (UPF/HPF & LPF):** M (Mains) & L (Load) = CC, C (Common) & V
   (Voltage taps 125/250/500 V) = PC, M–C link, CC range links (B1–B2 + E1–E2
   = parallel 10A, E1–B2 = series 5A), nameplate PF (UPF = unity, LPF = 0.2).
   Demo: MF = (Vrange × Irange × cos φ)/FSD; 250 V, LPF 0.2, FSD 250 W →
   needle 80 = 80 W (5A) vs 160 W (10A).
4. **Tachometer (Contact & Optical):** cone tip, optical sensor, display/hold.
   Demo: off-axis slip → coaxial seat → locked 1500 RPM.
5. **Rheostat (Wire-Wound):** fixed ends A/B, wiper C, rating plate. Demo: 2-wire series
   (Vout ≠ 0) vs 3-wire divider (0 → Vsupply, required for OCC).
6. **Variac (Autotransformer):** heading carries both names (Variac = autotransformer).
   Input, variable output, knob & dial. Demo: slow ramp, bench caption.
   Trap: no galvanic isolation.
7. **Starters:** DC callouts L-F-A, studs, NVC, OLR, 4-pt branch. Demo: handle sweep
   1 → RUN, Eb rises, Ia capped, NVC latches. The **AC Star-Delta** variant drops the
   A/B/C slots for a single control-ladder panel (STOP/START + K1 seal-in, timer T,
   star K3, delta K2, interlocks) with the numbered working sequence and usecase.

## Out of Scope
- **Phase 2:** Full experiment spreads for the 13 syllabus experiments.

## Verification
- `tsc -b` clean; renders verified at 390px (mobile) and 1280px (desktop).
