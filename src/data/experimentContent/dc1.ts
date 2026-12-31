import type { ExperimentModule } from '../types'

/** DC-1: OCC and Load Test on Self-Excited DC Shunt Generator. */
export const DC1: ExperimentModule = {
  parts: {
    occ: {
      specs: {
        nameplate: [{ label: 'M–G SET', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Rsh (field)', value: 'V–I method → 220 Ω' },
          { label: 'Speed N1', value: 'hold rated 1500 RPM' },
        ],
        stopLimit: 'OCC up to 1.25 × Vrated (~275 V) at constant N1',
      },
      circuitId: 'occ',
      table: {
        columns: [
          { meterId: 'A1', header: 'A1 (If) [A]' },
          { meterId: 'V1', header: 'V1 (Eo) at N1 [V]' },
          { header: 'E2 at N2=1200 [V]' },
        ],
        rows: [
          ['0.0', '8', '6.4'],
          ['0.4', '145', '116.0'],
          ['0.8', '225', '180.0'],
        ],
        sampleCount: 3,
      },
      procedure: [
        { bench: 'Keep S2 open → start prime mover at rated N1', why: 'Residual magnetism must build voltage before the field circuit closes' },
        { bench: 'Note residual Eo at If = 0', why: 'Confirms residual flux exists for self-excitation' },
        { bench: 'Close S2, decrease field Rh in one direction to 1.25 Vrated', why: 'Reversing If direction drags in hysteresis error' },
        { bench: 'Compute and plot E2 at N2 = 1200 RPM', why: 'E is proportional to speed at constant flux' },
      ],
      calculations: {
        items: [
          { formula: 'E2 = E1 × (N2 / N1)', sample: '145 × (1200/1500) = 116 V' },
          { formula: 'Rc = E1 / If1 (tangent slope)', sample: '145 / 0.4 = 362.5 Ω' },
          { formula: 'Nc = (Rsh / Rc) × N1', sample: '(220 / 362.5) × 1500 = 910 RPM' },
        ],
        why: [
          'Rc is the slope of the LINEAR part of the OCC — field resistance must stay below it to build voltage.',
          'Below Nc the machine will not self-excite at any field setting.',
          'Viva trap: OCC must be taken at CONSTANT speed or the knee points scatter.',
        ],
      },
      graph: {
        id: 'occ-curves',
        title: 'E0 vs If at N1 and N2',
        why: [
          'N1 curve sits above N2 curve — E ∝ N at the same If.',
          'Critical resistance: tangent to the linear region; Rsh line must intersect the curve or no build-up.',
        ],
      },
    },
    load: {
      specs: {
        nameplate: [{ label: 'M–G SET', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Irated', value: '3000/220 ≈ 13.6 A' },
          { label: 'Ra (armature)', value: '24 V DC V–I test → 0.8 Ω' },
        ],
        stopLimit: 'Stop loading at 1.0 × Irated (13.6 A)',
      },
      circuitId: 'dc-load',
      table: {
        columns: [
          { meterId: 'A1', header: 'A1 (If) [A]' },
          { meterId: 'A2', header: 'A2 (IL) [A]' },
          { header: 'Ia = IL+If [A]' },
          { meterId: 'V1', header: 'V1 (Vt) [V]' },
          { header: 'Eg [V]' },
        ],
        rows: [
          ['0.80', '0.0', '0.80', '220', '220.6'],
          ['0.75', '10.0', '10.75', '205', '213.6'],
        ],
        sampleCount: 2,
      },
      procedure: [
        { bench: 'Run at rated N1, build up to 220 V no-load', why: 'Sets the reference terminal voltage before loading' },
        { bench: 'Apply load in steps up to Irated, holding N1 constant', why: 'Speed sag under load would distort Eg if uncorrected' },
        { bench: 'Note A1, A2, V1 at every step', why: 'These three meters carry the whole characteristic' },
        { bench: 'Unload completely before switching OFF', why: 'Prevents switching arc at the load contactor' },
      ],
      calculations: {
        items: [
          { formula: 'Ia = IL + If', sample: '10.0 + 0.75 = 10.75 A' },
          { formula: 'Eg = Vt + Ia·Ra', sample: '205 + (10.75 × 0.8) = 213.6 V' },
          { formula: 'Ia·Ra drop', sample: '8.6 V' },
          { formula: 'AR drop = E0 − Eg', sample: '220.6 − 213.6 = 7.0 V' },
        ],
        why: [
          'Eg keeps falling below E0 — the gap is armature-reaction demagnetization, not copper drop.',
          'Internal characteristic (Eg vs Ia) droops harder than external (Vt vs IL) — Vt loses both IaRa and AR.',
          'Viva trap: AR drop is read E0 − Eg at the SAME field current, never from the external curve.',
        ],
      },
      graph: {
        id: 'load-curves',
        title: 'External (Vt vs IL) + Internal (Eg vs Ia)',
        why: [
          'Separation of the two curves shows armature reaction vs Ia·Ra copper drop.',
          'The Ia·Ra line alone explains the resistive part of the droop.',
        ],
      },
    },
  },
}
