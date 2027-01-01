import type { ExperimentModule } from '../types'

const round = (v: number, p = 100): number => Math.round(v * p) / p

/** DC-3: Brake (Load) Test on DC Series Motor. */
export const DC3: ExperimentModule = {
  parts: {
    main: {
      specs: {
        nameplate: [{ label: 'DC SERIES MOTOR', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Drum radius r', value: '0.15 m' },
          { label: 'Irated', value: '≈ 13.6 A' },
        ],
        stopLimit: 'NEVER start or run on no-load — keep initial belt load · stop at rated current',
      },
      circuitId: 'brake-series',
      table: {
        rowCount: 6,
        columns: [
          { key: 'i', header: 'A1 (I)', meterId: 'A1', input: true, max: 13.6 },
          { key: 'v', header: 'V1 (V)', meterId: 'V1', input: true, max: 242 },
          { key: 'n', header: 'N (RPM)', input: true, max: 1800 },
          { key: 's1', header: 'S1 (kg)', input: true, max: 20 },
          { key: 's2', header: 'S2 (kg)', input: true, max: 20 },
          { key: 't', header: 'T (N·m)', compute: (r) => 0.15 * Math.abs(r.s1 - r.s2) * 9.81, fmt: 2 },
          { key: 'pin', header: 'Pin (W)', compute: (r) => r.v * r.i, fmt: 0 },
          { key: 'pout', header: 'Pout (W)', compute: (r) => (2 * Math.PI * r.n * (0.15 * Math.abs(r.s1 - r.s2) * 9.81)) / 60, fmt: 0 },
          { key: 'eta', header: '%η', compute: (r) => {
              const pin = r.v * r.i
              if (pin === 0) return null
              const pout = (2 * Math.PI * r.n * (0.15 * Math.abs(r.s1 - r.s2) * 9.81)) / 60
              return (pout / pin) * 100
            }, fmt: 1 },
        ],
      },
      procedure: [
        { bench: 'Keep an initial belt load — never run a series motor unloaded.', why: 'At no load the flux collapses and the motor races toward runaway.' },
        { bench: 'Start with maximum starting resistance; cut it out gradually.', why: 'At standstill only Ra limits the inrush — the starter eats it instead.' },
        { bench: 'Load in steps to rated current — never release the belt to zero.', why: 'Flux follows armature current; near-zero load means dangerous overspeed.' },
        { bench: 'Note S1 and S2 from the two spring balances at each load step.', why: 'The belt tightens one side (S1) and slackens the other (S2); their difference × drum radius × 9.81 is the braking torque.' },
        { bench: 'Switch the supply OFF before loosening the belt.', why: 'Unload only with the supply dead — same runaway guard.' },
      ],
      calculations: {
        items: [
          { formula: 'Pin = V·I', compute: ({ rows }) => rows.length ? `= ${round(rows[rows.length - 1].v * rows[rows.length - 1].i)} W` : null },
          { formula: 'T = r·|S1 − S2|·9.81', compute: ({ rows }) => {
              const r = rows[rows.length - 1]
              return rows.length ? `= ${round(0.15 * Math.abs(r.s1 - r.s2) * 9.81)} N·m` : null
            } },
          { formula: 'Pout = 2π·N·T / 60', compute: ({ rows }) => {
              if (!rows.length) return null
              const r = rows[rows.length - 1]
              const t = 0.15 * Math.abs(r.s1 - r.s2) * 9.81
              return `= ${round((2 * Math.PI * r.n * t) / 60)} W`
            } },
          { formula: '%η = Pout / Pin × 100', compute: ({ rows }) => {
              if (!rows.length) return null
              const r = rows[rows.length - 1]
              const pin = r.v * r.i
              if (pin === 0) return null
              const t = 0.15 * Math.abs(r.s1 - r.s2) * 9.81
              return `= ${round(((2 * Math.PI * r.n * t) / 60 / pin) * 100)}%`
            } },
        ],
        why: [
          'Before saturation T ∝ Ia² (flux tracks current) — that is the series motor\'s huge starting torque.',
          'After saturation the T vs Ia curve straightens — flux stops growing.',
          'Efficiency beats the shunt at high torque — but only with load present, never at no-load.',
        ],
      },
      graph: {
        id: 'brake-series-curves',
        title: 'Performance · Electrical · Mechanical characteristics',
        why: [
          'What they mean: Performance = efficiency vs output (how well input becomes output); Electrical = torque vs current; Mechanical = speed vs torque.',
          'How to plot: every table row gives one point per panel — Pout on X for performance, I on X for electrical, T on X for mechanical.',
          'Electrical: T vs I — before saturation T ∝ I² because flux tracks current (the series motor\u2019s huge starting torque); it straightens once the poles saturate.',
          'Mechanical: N vs T — speed falls steeply as torque rises; that hyperbolic droop is exactly why unloading is fatal.',
        ],
        live: [
          { x: 'pout', xLabel: 'Pout (W)', series: [{ key: 'eta', label: '%η vs Pout' }] },
          { x: 'i', xLabel: 'I (A)', series: [{ key: 't', label: 'T vs I' }] },
          { x: 't', xLabel: 'T (N·m)', series: [{ key: 'n', label: 'N vs T' }] },
        ],
      },
    },
  },
}
