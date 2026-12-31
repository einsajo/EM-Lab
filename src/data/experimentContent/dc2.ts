import type { ExperimentModule } from '../types'

/** DC-2: Swinburne's (No-Load) Test & Brake (Load) Test on DC Shunt Motor. */
export const DC2: ExperimentModule = {
  parts: {
    swinburne: {
      specs: {
        nameplate: [{ label: 'DC SHUNT MOTOR', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Ra (armature)', value: '24 V DC V–I test → 0.8 Ω (hot ≈ 1.2 × cold)' },
        ],
        stopLimit: 'Strictly NO-LOAD at rated 220 V, 1500 RPM',
      },
      circuitId: 'swinburne',
      table: {
        columns: [
          { meterId: 'V1', header: 'V1 (V) [V]' },
          { meterId: 'A1', header: 'A1 (Io) [A]' },
          { meterId: 'A2', header: 'A2 (Ish) [A]' },
          { header: 'Ia0 [A]' },
          { header: 'Wc [W]' },
        ],
        rows: [['220', '1.8', '0.8', '1.0', '395.2']],
        sampleCount: 1,
      },
      procedure: [
        { bench: 'Field Rh at MIN → start motor via 3-pt starter', why: 'Max field gives safe, low starting speed' },
        { bench: 'Adjust field Rh to hold exact rated 1500 RPM at 220 V', why: 'Test is valid only at rated voltage and speed' },
        { bench: 'Note the single steady no-load reading (V1, A1, A2)', why: 'One clean point — the whole test hangs on it' },
      ],
      calculations: {
        items: [
          { formula: 'Ia0 = I0 − Ish', sample: '1.8 − 0.8 = 1.0 A' },
          { formula: 'Wc = V·I0 − Ia0²·Ra', sample: '(220 × 1.8) − (1.0² × 0.8) = 395.2 W' },
          { formula: 'Motor (I = 10 A): Ia = I − Ish; %ηm = [VI − (Wc + Ia²Ra)] / VI × 100', sample: 'Ia = 9.2 A → 79.0%' },
          { formula: 'Generator (I = 10 A): Ia = I + Ish; %ηg = VI / (VI + Wc + Ia²Ra) × 100', sample: 'Ia = 10.8 A → 81.8%' },
        ],
        why: [
          'Wc bundles iron + friction + windage as CONSTANT losses — valid while V and N stay rated.',
          'Indirect test: no brake, no heating — efficiency of a big machine from a tiny no-load input.',
          'Viva trap: efficiency differs as motor vs generator because Ia changes sign relative to Ish.',
        ],
      },
      graph: {
        id: 'eta-curves',
        title: '%η vs Output — Generator & Motor',
        why: [
          'Generator curve peaks higher than motor at the same Wc — Ia is larger as generator.',
          'Peak sits near where variable copper loss equals constant Wc.',
        ],
      },
    },
    brake: {
      specs: {
        nameplate: [{ label: 'DC SHUNT MOTOR', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Drum radius r', value: '0.15 m' },
          { label: 'Irated', value: '≈ 13.6 A' },
        ],
        stopLimit: 'Stop tightening belt at 1.0 × Irated · cooling water in drum',
      },
      circuitId: 'brake-shunt',
      table: {
        columns: [
          { meterId: 'V1', header: 'V1 (V)' },
          { meterId: 'A2', header: 'A2 (I)' },
          { header: 'N (RPM)' },
          { header: 'S1 (kg)' },
          { header: 'S2 (kg)' },
          { header: 'T (N·m)' },
          { header: 'Pin (W)' },
          { header: 'Pout (W)' },
          { header: '%η' },
        ],
        rows: [
          ['220', '2.0', '1500', '0.0', '0.0', '0.0', '440', '0', '0%'],
          ['220', '10.0', '1440', '10.0', '2.0', '11.77', '2200', '1775', '80.7%'],
        ],
        sampleCount: 2,
      },
      procedure: [
        { bench: 'Brake belt fully loose + water in drum → start motor, set rated speed', why: 'Zero load at start; water eats the friction heat' },
        { bench: 'Tighten belt in steps up to Irated, noting V, I, N, S1, S2', why: 'Stepped loading gives the full performance curve' },
        { bench: 'Loosen belt fully before stopping', why: 'A loaded start next time would trip the starter on torque overload' },
      ],
      calculations: {
        items: [
          { formula: 'Pin = V·I', sample: '220 × 10 = 2200 W' },
          { formula: 'T = r·|S1 − S2|·9.81', sample: '0.15 × 8.0 × 9.81 = 11.77 N·m' },
          { formula: 'Pout = 2π·N·T / 60', sample: '2π(1440)(11.77)/60 = 1775 W' },
          { formula: '%η = Pout / Pin × 100', sample: '1775 / 2200 = 80.7%' },
        ],
        why: [
          'Spring-balance difference IS the tangential brake force — torque follows directly from r·ΔS·g.',
          'Speed falls slightly with load: shunt motor is a nearly-constant-speed machine.',
          'Viva trap: forgetting 9.81 (kgf → N) or mixing cm with m wrecks Pout by orders.',
        ],
      },
      graph: {
        id: 'brake-shunt-curves',
        title: 'Performance · Electrical · Mechanical curves',
        why: [
          'T vs Ia is linear through origin — T ∝ Ia at constant flux.',
          'N vs T droops only slightly — the classic shunt signature.',
        ],
      },
    },
  },
}
