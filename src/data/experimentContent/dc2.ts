import type { ExperimentModule } from '../types'

const round = (v: number, p = 100): number => Math.round(v * p) / p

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
        rowCount: 1,
        columns: [
          { key: 'v', header: 'V1 (V) [V]', meterId: 'V1', input: true },
          { key: 'io', header: 'A1 (Io) [A]', meterId: 'A1', input: true },
          { key: 'ish', header: 'A2 (Ish) [A]', meterId: 'A2', input: true },
          { key: 'ia0', header: 'Ia0 [A]', compute: (r) => r.io - r.ish, fmt: 2 },
          { key: 'wc', header: 'Wc [W]', compute: (r) => r.v * r.io - (r.io - r.ish) ** 2 * 0.8, fmt: 1 },
        ],
      },
      procedure: [
        { bench: 'Start the motor with field rheostat at MINIMUM resistance.', why: 'Maximum field gives the lowest, safest starting speed.' },
        { bench: 'Set exactly rated 220 V and rated 1500 RPM.', why: 'The test is valid only at rated voltage and speed.' },
        { bench: 'Take one steady no-load reading: V, Io and Ish.', why: 'One clean point carries the whole test — wait for the needles to settle.' },
      ],
      calculations: {
        items: [
          { formula: 'Ia0 = Io − Ish', compute: ({ rows }) => rows.length ? `= ${round(rows[0].io - rows[0].ish)} A` : null },
          { formula: 'Constant loss Wc = V·Io − Ia0²·Ra', compute: ({ rows }) => rows.length ? `= ${round(rows[0].v * rows[0].io - (rows[0].io - rows[0].ish) ** 2 * 0.8)} W` : null },
          { formula: 'As motor at I = 10 A: Ia = I − Ish; %ηm = [VI − (Wc + Ia²Ra)] / VI × 100', compute: ({ rows }) => {
              if (!rows.length) return null
              const wc = rows[0].v * rows[0].io - (rows[0].io - rows[0].ish) ** 2 * 0.8
              const ia = 10 - rows[0].ish
              return `= ${round((rows[0].v * 10 - (wc + ia * ia * 0.8)) / (rows[0].v * 10) * 100)}%`
            } },
          { formula: 'As generator at I = 10 A: Ia = I + Ish; %ηg = VI / (VI + Wc + Ia²Ra) × 100', compute: ({ rows }) => {
              if (!rows.length) return null
              const wc = rows[0].v * rows[0].io - (rows[0].io - rows[0].ish) ** 2 * 0.8
              const ia = 10 + rows[0].ish
              return `= ${round((rows[0].v * 10) / (rows[0].v * 10 + wc + ia * ia * 0.8) * 100)}%`
            } },
        ],
        why: [
          'Wc bundles iron + friction + windage as constant losses — valid only while V and speed stay rated.',
          'Indirect test: full-load efficiency of a big machine from a tiny no-load input — no brake, no heating.',
          'Motor and generator efficiencies differ because Ia flips sign relative to Ish.',
        ],
      },
      graph: {
        id: 'eta-curves',
        title: '%η vs Output — Generator & Motor',
        why: [
          'Generator peaks higher than motor at the same Wc — its Ia is larger.',
          'The peak sits near where variable copper loss equals the constant Wc.',
        ],
        liveNote: (allRows) => {
          const r = allRows.swinburne?.[0]
          if (!r) return null
          const wc = r.v * r.io - (r.io - r.ish) ** 2 * 0.8
          const im = 10 - r.ish
          const ig = 10 + r.ish
          const em = ((r.v * 10 - (wc + im * im * 0.8)) / (r.v * 10)) * 100
          const eg = ((r.v * 10) / (r.v * 10 + wc + ig * ig * 0.8)) * 100
          return `Your Wc = ${round(wc)} W · motor η at 10 A = ${round(em)}% · generator η = ${round(eg)}%`
        },
      },
    },
    brake: {
      specs: {
        nameplate: [{ label: 'DC SHUNT MOTOR', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Drum radius r', value: '0.15 m' },
          { label: 'Irated', value: '≈ 13.6 A' },
        ],
        stopLimit: 'Stop tightening the belt at rated current · keep cooling water in the drum',
      },
      circuitId: 'brake-shunt',
      table: {
        rowCount: 6,
        columns: [
          { key: 'v', header: 'V1 (V)', meterId: 'V1', input: true },
          { key: 'i', header: 'A2 (I)', meterId: 'A2', input: true },
          { key: 'n', header: 'N (RPM)', input: true },
          { key: 's1', header: 'S1 (kg)', input: true },
          { key: 's2', header: 'S2 (kg)', input: true },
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
        { bench: 'Belt fully loose, water in the brake drum; start and set rated speed.', why: 'Zero load at start; the water carries away the friction heat.' },
        { bench: 'Tighten the belt in steps to rated current; record V, I, speed, S1, S2.', why: 'Stepped loading traces the full performance curve.' },
        { bench: 'Slacken the belt fully before stopping.', why: 'A loaded restart would trip the starter on torque overload.' },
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
          'The spring-balance difference IS the tangential brake force — torque follows directly from r·ΔS·g.',
          'Speed falls only slightly with load — the shunt motor is a nearly-constant-speed machine.',
          'Forgetting 9.81 (kgf → N) or mixing cm with m wrecks Pout by orders of magnitude.',
        ],
      },
      graph: {
        id: 'brake-shunt-curves',
        title: '%η vs Output Power',
        why: [
          'Efficiency climbs with load then flattens — constant loss matters less as output grows.',
          'T vs Ia stays linear through the origin because flux is constant in a shunt motor.',
        ],
        live: [
          { x: 'pout', xLabel: 'Pout (W)', series: [{ key: 'eta', label: '%η' }] },
        ],
      },
    },
  },
}
