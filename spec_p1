# Phase 1 Specification: Record Shell, Instruments & Machines

## Tech Stack
- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS (custom paper/ruled-line utilities)
- **Graphics:** Custom interactive React SVG components (sketchy pencil aesthetic)
- **Architecture:** Data-driven. All engineering content lives in `src/data/` (`instruments.ts`, `machines.ts`, `experiments.ts`), completely decoupled from UI components.

## Scope of Phase 1

### 1. Record Book Shell & Navigation
- Responsive layout switching cleanly between Desktop 2-page spread and Mobile single-column view.
- Sticky side index tabs: `Intro`, `Instruments`, `Machines`, `Experiments`.

### 2. Intro / Index Page
- Styled as Page 1 of an Indian lab record book.
- **Heading:** Electrical Machines Lab
- **Aim:** To practically understand electrical machines, bench instruments, and lab experiments.
- **Clickable Index Boxes:**
  1. Instruments & Bench Gear (links to Instruments module)
  2. Machines Required (links to Machines module)
  3. Experiments (lists the 13 core syllabus experiments grouped by machine type; clickable placeholders marked "Phase 2" for now).

### 3. Instruments & Bench Gear Module (7 Items)
Each item uses a 3-part layout: **Interactive Pencil SVG** (clickable terminals/pins), **Quick Bench Rules** (bullets), and a **Red-Pen "Why?" / Lab Trap** card.
1. **Ammeter (MC & MI):** Series connection, low internal resistance, dual-range multiplying factor example (e.g., 5A/10A pin scaling).
2. **Voltmeter (MC & MI):** Parallel connection, high internal resistance, range selection.
3. **Wattmeter (UPF vs. LPF):** `M-L-C-V` terminal wiring, why `M-C` are shorted, why LPF is used for no-load/OC tests, how to fix reverse deflection.
4. **Tachometer:** Contact vs. non-contact usage, safe shaft alignment.
5. **Rheostat:** Current/ohm rating check, series resistor vs. potential divider hookup.
6. **Variac (Autotransformer):** Why it must be at zero before energizing the MCB.
7. **Starters (3-Point, 4-Point, Star-Delta):** `L-F-A` terminal breakdown and why starters are needed to limit starting armature current.

### 4. Machines Required Module (4 Groups)
Each machine shows a realistic **Interactive Lab Panel Terminal Board SVG** (clicking terminals explains winding type and bench hookup) + **Critical Lab Trap**.
1. **DC Machines:** Shunt & Series motors/generators (`A1-A2`, `F1-F2`, `Y1-Y2` panel hookup; trap: never start series motor on no-load, never open shunt field while running).
2. **1-Phase Transformer:** LV vs. HV winding terminals, polarity markings.
3. **Induction Machines:** 3-Phase Squirrel Cage, 3-Phase Slip Ring, and 1-Phase IM terminal boards.
4. **Synchronous Machines:** 3-Phase Alternator armature (`R-Y-B` / `U-V-W`) and DC field excitation terminals.
