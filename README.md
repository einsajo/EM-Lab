# EM-Lab — Electrical Machines Lab Helper

A fast, mobile-first bench companion for Indian B.Tech EE/EEE/ECE electrical machines labs.
Cream **Cover** page → **Flip →** into a pure-black **Workbench**: white schematic SVGs,
cyan highlights, amber lab traps, terse B.Tech-level copy.

See [`vision.md`](vision.md) and [`spec_phase1.md`](spec_phase1.md).

## Tech Stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** — workbench tokens + demo keyframes in `src/index.css`
- **Hand-built interactive SVGs** — schematics, bench demos (no raster images)
- **Data-driven** — all engineering content in `src/data/`

## Getting Started

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build
```

## Project Structure

```
src/
  data/                     # all engineering content (no UI imports)
    types.ts                #   Callout, Flashcard, Instrument, Experiment, Machine...
    groups.ts               #   the four machine families
    instruments.ts          #   7 instruments: callouts + flashcards (+ starter variants)
    experiments.ts          #   13 syllabus experiments grouped by machine type
    machines.ts             #   machine panel data (consumed by PR #3)
  components/
    layout/                 #   WorkbenchShell, SubTabRail
    instruments/            #   CalloutList, DemoFrame, Flashcards
    svg/
      instruments/          #   lettered schematic SVGs + Badge + registry
      demos/                #   Slot B bench-demo animations + registry
  pages/                    #   CoverPage, ExperimentsPanel, InstrumentsPanel, MachinesPanel
```

## Status

- [x] **PR #1:** Project scaffold + data layer
- [x] **PR #2:** Cover + Workbench dark UI; full Instruments module (schematics,
  bench demos, flip flashcards); Experiments panel (Phase 2 placeholders);
  Machines panel placeholders
- [x] **Machines module:** 4-Block Workbench layout with animated circuits, equations, pre-flight checklists & lab traps; view/tab persistence via localStorage
- [x] **Experiments module:** 5 active experiments (3 DC + 2 Transformer) with 5-slot spreads — live observation tables (type your bench readings, computed columns fill in), live calculations, live-plotted graphs; all persisted in localStorage
- [x] **PWA:** installable on the bench phone (manifest + icons + offline service worker)
- [ ] **Phase 2:** Induction & Synchronous experiment batches
