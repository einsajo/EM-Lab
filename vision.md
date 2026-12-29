# Electrical Machines Lab — Helper (Vision)

## Core Objective
A fast, mobile-first web app for Indian B.Tech Electrical/EEE/ECE students: a practical
bench companion for the electrical machines lab. Every schematic, demo and flashcard
answers the question that matters at the bench: **what do I do, and why**.

## Target User & Context
- B.Tech students preparing before lab, standing at the machine bench, or revising for viva.
- **Primary device:** smartphones — fast, zero-lag on budget Android devices.

## Product Shape: Cover → Workbench
- **Cover:** yellowish, realistically aged record paper (unruled). Centered title
  *Electrical Machines Lab*, sub-heading *Helper*. It is the marketing + front-desk face:
  an objectives block routes **lab students** (pre-lab prep, exam revision) to the
  **Experiments** tab and **placement/interview aspirants** (industrial electrical job
  interviews) to the **Machines** tab. Flip via the **Flip →** button or a tap anywhere.
- **Workbench:** pure black lab-bench UI. A subtle top-left icon returns to the Cover.
  Snappy transitions (~150–250ms); no page-curl gimmicks.

## Workbench Design System
- **Background:** pure black `#000000`; **borders:** 1px `#262626`.
- **Fonts:** Inter (content) + JetBrains Mono (labels, formulas, terminals).
- **Schematics:** crisp white-line SVGs, lettered callout badges (A, B, C…).
- **Cyan `#22d3ee`:** active selection — tabs, callout highlights, readouts.
- **Amber `#f59e0b`:** lab traps — [TRAP] flashcards, overrange warnings, limit lines.
- **Primary tabs:** Experiments (default) · Instruments · Machines.

## Content & Copy Rules
- **B.Tech engineering register.** Terse bullets and 1–2 line answers.
- No paragraphs, no childish explanations, no meta-text (no "Aim", no "60% lab / 40% intuition").
- Formulas in plain engineering notation: `Ia = (V − Eb)/Ra`, `MF = 10/5 = 2`.
- Diagrams are hand-built interactive SVGs — never AI-generated raster images.

## Module Pattern (Instruments, later Machines)
Every instrument follows the same 3-slot layout:
- **Slot A — Schematic + Callouts:** crisp schematic SVG with lettered badges; all part
  descriptions listed underneath. Tapping a badge or its row highlights both in cyan.
- **Slot B — Bench Demo:** compact auto-playing, replayable SVG animation of the one
  bench skill that matters (range selection, MF calculation, coaxial seating, ...).
- **Slot C — Flip Flashcards:** question front, 1–2 line answer + formula on the back;
  amber-bordered [TRAP] cards for the classic lab accidents.

## Non-Goals (Strict Constraints)
- No ruled/margin record-book pages, no handwriting fonts, no decorative stamps.
- No walls of theory — bullets, demos, flashcards only.
- No test-lamp coil identification guides — panel terminals (`A1-A2`, `F1-F2`, `M-L-C-V`,
  `U-V-W`) are assumed marked.
