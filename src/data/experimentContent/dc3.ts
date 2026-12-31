import type { ExperimentModule } from '../types'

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
        stopLimit: 'NEVER start or run on no-load — keep initial belt load · stop at 1.0 × Irated',
      },
      circuitId: 'brake-series',
      table: {
        columns: [
          { meterId: 'V1', header: 'V1 (V)' },
          { meterId: 'A1', header: 'A1 (I)' },
          { header: 'N (RPM)' },
          { header: 'S1 (kg)' },
          { header: 'S2 (kg)' },
          { header: 'T (N·m)' },
          { header: 'Pin (W)' },
          { header: 'Pout (W)' },
          { header: '%η' },
        ],
        rows: [
          ['220', '5.0', '1850', '5.0', '2.0', '4.41', '1100', '855', '77.7%'],
          ['220', '10.0', '1350', '13.0', '4.0', '13.24', '2200', '1872', '85.1%'],
        ],
        sampleCount: 2,
      },
      procedure: [
        { bench: 'Apply initial belt load + water in drum', why: 'Zero load on a series motor means runaway overspeed' },
        { bench: 'Starting Rh at MAX → MCB ON, cut out Rh gradually', why: 'Series inrush at standstill would burn the armature' },
        { bench: 'Vary belt load in steps up to Irated — never release to zero', why: 'Flux follows Ia; near-zero load collapses flux and speed climbs dangerously' },
        { bench: 'Switch OFF MCB before releasing the belt', why: 'Unload only with the supply dead — same runaway guard' },
      ],
      calculations: {
        items: [
          { formula: 'Pin = V·I', sample: '220 × 10 = 2200 W' },
          { formula: 'T = r·|S1 − S2|·9.81', sample: '0.15 × 9.0 × 9.81 = 13.24 N·m' },
          { formula: 'Pout = 2π·N·T / 60', sample: '= 1872 W' },
          { formula: '%η = Pout / Pin × 100', sample: '1872 / 2200 = 85.1%' },
        ],
        why: [
          'Before saturation T ∝ Ia² (flux tracks current) — that is the series motor\'s huge starting torque.',
          'After saturation the T vs Ia curve straightens — flux stops growing.',
          'Viva trap: series motor efficiency peaks higher than shunt at high torque — but only with load present.',
        ],
      },
      graph: {
        id: 'brake-series-curves',
        title: 'Performance · Electrical · Mechanical curves',
        why: [
          'T vs Ia bends parabolic then linear — saturation knee.',
          'N vs T is a hyperbolic droop — the anti-shunt curve; also why no-load is fatal.',
        ],
      },
    },
  },
}
