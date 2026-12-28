# Electrical Machines Lab — Practical Companion (Vision)

## Core Objective
A fast, mobile-first web app for Indian B.Tech Electrical/EEE/ECE students that acts as a **60% Lab & Viva Helper** and **40% Practical Engineering Intuition** guide. 

Instead of walls of textbook theory or blind commands ("use an LPF wattmeter"), every component and step answers the practical **"Why?"** at the lab bench.

## Target User & Context
- Indian B.Tech students preparing before lab, standing at the machine bench, or revising the night before practical exams.
- **Primary Device:** Smartphones (must be fast, scannable, and zero-lag on budget Android devices).

## Aesthetic & UX Principles
- **Indian Lab Record Book Theme:** Unruled paper for diagrams, ruled paper for notes, blue-ink/pencil styling, and red-pen margin callouts for critical lab traps.
- **Readability First:** Handwritten-style font ONLY for main headings, stamps, and margin notes. Crisp sans-serif/monospace font for all technical specs, formulas, and wiring rules.
- **Responsive Layout:**
  - *Desktop:* Classic 2-page open record book spread (Left: diagram, Right: notes).
  - *Mobile:* Single-page vertical flow with collapsible/pinned diagram at the top and ruled notes below.
- **Navigation:** Snappy 150ms transitions (no heavy 3D page-curl lag) + persistent side index tabs (`Intro`, `Instruments`, `Machines`, `Experiments`).
- **Diagrams:** Interactive, pencil-sketch-style **SVGs** (never AI-generated raster images). Terminals (`M-L-C-V`, `A1-A2`, `F1-F2`) must be accurate and clickable.

## Non-Goals (Strict Constraints)
- No walls of descriptive paragraph notes. Use scannable flashcards, bullet points, and interactive diagrams.
- No test-lamp coil identification guides—assume lab panel terminals (`A1-A2`, `F1-F2`, `Y1-Y2`, `U-V-W`) are clearly marked.
- 
