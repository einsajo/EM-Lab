import type { ExperimentModule } from '../types'

const round = (v: number, p = 100): number => Math.round(v * p) / p

/** TF-2: Load Test on 1-Ph Transformer (3 kVA, 230/115 V, 50 Hz). */
export const TF2: ExperimentModule = {
  parts: {
    main: {
      specs: {
        nameplate: [{ label: '1-PH TRANSFORMER', value: '3 kVA · 230/115 V · 50 Hz' }],
        measureFirst: [{ label: 'I2 rated', value: '3000/115 ≈ 26.1 A' }],
        stopLimit: 'Stop loading at rated secondary current (26.1 A) · hold V1 constant at 230 V',
      },
      circuitId: 'tf-load',
      table: {
        rowCount: 6,
        columns: [
          { key: 'v1', header: 'V1 (V)', meterId: 'V1', input: true, max: 253 },
          { key: 'i1', header: 'A1 (I1)', meterId: 'A1', input: true, max: 13 },
          { key: 'w1', header: 'W1 (Pin)', meterId: 'W1', input: true, max: 3000 },
          { key: 'v2', header: 'V2 (V)', meterId: 'V2', input: true, max: 126.5 },
          { key: 'i2', header: 'A2 (I2)', meterId: 'A2', input: true, max: 26.1 },
          { key: 'pout', header: 'Pout (W)', compute: (r) => r.v2 * r.i2, fmt: 0 },
          { key: 'eta', header: '%η', compute: (r) => (r.w1 === 0 ? null : (r.v2 * r.i2 / r.w1) * 100), fmt: 1 },
          { key: 'reg', header: '%Reg', compute: (r, all) => all.length && all[0].v2 !== 0 ? ((all[0].v2 - r.v2) / all[0].v2) * 100 : null, fmt: 2 },
        ],
      },
      procedure: [
        { bench: 'S2 open, variac at zero; raise the primary to rated 230 V.', why: 'The no-load secondary voltage is the regulation reference.' },
        { bench: 'Note the no-load secondary voltage (115 V) in row 1.', why: 'Regulation is measured against no-load voltage, not rated voltage.' },
        { bench: 'Close S2, step the resistive load to rated secondary current (26.1 A), holding V1 at 230 V.', why: 'Constant V1 keeps core flux constant; at UPF, V2·I2 is already real power.' },
        { bench: 'Unload, return the variac to zero, then switch off.', why: 'Never switch the supply into a live load step.' },
      ],
      calculations: {
        items: [
          { formula: 'Pin = W1 (wattmeter × MF)', compute: ({ rows }) => rows.length ? `= ${round(rows[rows.length - 1].w1)} W` : null },
          { formula: 'Pout = V2 · I2', compute: ({ rows }) => rows.length ? `= ${round(rows[rows.length - 1].v2 * rows[rows.length - 1].i2)} W` : null },
          { formula: '%η = Pout / Pin × 100', compute: ({ rows }) => {
              if (!rows.length || rows[rows.length - 1].w1 === 0) return null
              const r = rows[rows.length - 1]
              return `= ${round((r.v2 * r.i2 / r.w1) * 100)}%`
            } },
          { formula: '%Reg = (V2NL − V2) / V2NL × 100 (V2NL = row 1)', compute: ({ rows }) => {
              if (rows.length < 2 || rows[0].v2 === 0) return null
              const r = rows[rows.length - 1]
              return `= ${round(((rows[0].v2 - r.v2) / rows[0].v2) * 100)}%`
            } },
        ],
        why: [
          'Resistive load means cos φ = 1 — V2·I2 is already real power, no wattmeter needed on the secondary.',
          'The regulation you measure here contains both copper loss and leakage-reactance effects.',
          '%Reg is always against the no-load row — never against rated V2.',
        ],
      },
      graph: {
        id: 'tf-load-curves',
        title: '%η and %Reg vs Secondary Current',
        why: [
          'η peaks where iron loss equals copper loss — mid-load, not full load.',
          '%Reg rises almost linearly with load current at UPF.',
        ],
        live: [
          { x: 'i2', xLabel: 'I2 (A)', series: [{ key: 'eta', label: '%η' }] },
          { x: 'i2', xLabel: 'I2 (A)', series: [{ key: 'reg', label: '%Reg' }] },
        ],
      },
    },
  },
}
