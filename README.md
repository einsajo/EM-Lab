# EM-Lab — Electrical Machines Lab, Practical Companion

A fast, mobile-first web app for Indian B.Tech EE/EEE/ECE students: **60% lab & viva helper,
40% practical engineering intuition**, styled as an Indian lab record book — unruled paper for
diagrams, ruled paper for notes, blue-ink/pencil styling, and red-pen margin callouts for the
critical lab traps.

See [`vision.md`](vision.md) for the product vision and [`spec_phase1.md`](spec_phase1.md) for
the Phase 1 scope.

## Tech Stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** — custom paper/ruled-line utilities in `src/index.css`
- **Custom interactive React SVG components** (pencil-sketch aesthetic, no raster images)
- **Data-driven architecture** — all engineering content lives in `src/data/`, decoupled from UI

## Getting Started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
```

## Project Structure

```
src/
  data/                  # all engineering content (data-driven, no UI imports)
    types.ts             #   TypeScript interfaces: Instrument, Machine, Terminal, LabTrap, Experiment
    groups.ts            #   the four machine families
    instruments.ts       #   7 bench instruments (rules + red-pen traps + terminals)
    machines.ts          #   4 machine groups with panel terminal data
    experiments.ts       #   13 syllabus experiments grouped by machine type (Phase 2 placeholders)
  components/
    layout/              #   RecordBookShell, Spread, IndexTabs, ExperimentIndex
    svg/                 #   pencil-sketch SVG components (interactive panels land here in Phase 1)
  pages/                 #   Intro / Instruments / Machines / Experiments spreads
```

## Status

- [x] **Phase 1 (start):** Record book shell (responsive 2-page spread → single column),
  side index tabs, Intro page with clickable index boxes, data layer + interfaces,
  13 experiment placeholders stamped "Phase 2"
- [ ] **Phase 1 (next):** Interactive SVG modules for the 7 instruments and 4 machine groups
- [ ] **Phase 2:** Full experiment spreads (aim, circuit diagram, procedure, tables, viva traps)
