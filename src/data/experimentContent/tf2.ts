import type { ExperimentModule } from '../types'

/** TF-2: Load Test on 1-Ph Transformer (3 kVA, 230/115 V, 50 Hz). */
export const TF2: ExperimentModule = {
  parts: {
    main: {
      specs: {
        nameplate: [{ label: '1-PH TRANSFORMER', value: '3 kVA · 230/115 V · 50 Hz' }],
        measureFirst: [{ label: 'I2 rated', value: '3000/115 ≈ 26.1 A' }],
        stopLimit: 'Stop loading at 1.0 × I2 rated · hold V1 constant at 230 V',
      },
      circuitId: 'tf-load',
      table: {
        columns: [
          { meterId: 'V1', header: 'V1 (V)' },
          { meterId: 'A1', header: 'A1 (I1)' },
          { meterId: 'W1', header: 'W1 (Pin)' },
          { meterId: 'V2', header: 'V2 (V)' },
          { meterId: 'A2', header: 'A2 (I2)' },
          { header: 'Pout (W)' },
          { header: '%η' },
          { header: '%Reg' },
        ],
        rows: [
          ['230', '0.6', '32', '115', '0.0', '0', '0%', '0%'],
          ['230', '7.2', '1580', '112', '13.2', '1478', '93.6%', '2.61%'],
        ],
        sampleCount: 2,
      },
      procedure: [
        { bench: 'Variac at 0 V, S2 open → MCB ON, raise to 230 V', why: 'Open-circuit voltage V2NL is the regulation reference' },
        { bench: 'Note V2NL = 115 V', why: 'Regulation is measured against no-load voltage' },
        { bench: 'Close S2, step resistive load to I2 rated, holding V1 constant', why: 'Constant V1 keeps core flux constant — Pout = V2·I2 at UPF' },
        { bench: 'Unload and return variac to 0 V before MCB OFF', why: 'Never switch the supply into a live load step' },
      ],
      calculations: {
        items: [
          { formula: 'Pin = W1 × MF', sample: '= 1580 W' },
          { formula: 'Pout = V2 · I2', sample: '112 × 13.2 = 1478 W' },
          { formula: '%η = Pout / Pin × 100', sample: '1478 / 1580 = 93.6%' },
          { formula: '%Reg = (V2NL − V2) / V2NL × 100', sample: '(115 − 112) / 115 = 2.61%' },
        ],
        why: [
          'Resistive load → cos φ = 1, so V2·I2 is already real power — no wattmeter needed on the secondary.',
          'Regulation here is the honest drop: it contains both copper loss and leakage-reactance effects.',
          'Viva trap: %Reg is measured against V2NL (no-load), never against rated V2.',
        ],
      },
      graph: {
        id: 'tf-load-curves',
        title: '%η vs Output · %Reg vs Output',
        why: [
          'η peaks where iron loss equals copper loss — mid-load, not full load.',
          '%Reg rises almost linearly with load current at UPF.',
        ],
      },
    },
  },
}
