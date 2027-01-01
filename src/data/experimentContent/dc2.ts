import type { ExperimentModule, ObsRow } from '../types'

const round = (v: number, p = 100): number => Math.round(v * p) / p

/** Measured Ra from the Part C readings, when entered. */
const partCRa = (allRows: Record<string, ObsRow[]>): number | null => {
  const rows = (allRows.ra ?? []).filter((r) => r.ia > 0)
  if (!rows.length) return null
  return rows.reduce((s, r) => s + r.v / r.ia, 0) / rows.length
}

/** Ra to use in loss computations: measured in Part C, else assumed 0.8 Ω. */
const raOf = (allRows: Record<string, ObsRow[]> | undefined): number => partCRa(allRows ?? {}) ?? 0.8

/** DC-2: Swinburne's (No-Load) Test & Brake (Load) Test on DC Shunt Motor. */
export const DC2: ExperimentModule = {
  parts: {
    swinburne: {
      specs: {
        nameplate: [{ label: 'DC SHUNT MOTOR', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Ra (armature)', value: 'measure in Part C (V–I) first' },
        ],
        stopLimit: 'Strictly NO-LOAD at rated 220 V, 1500 RPM',
      },
      circuitId: 'swinburne',
      table: {
        rowCount: 1,
        columns: [
          { key: 'v', header: 'V1 (V) [V]', meterId: 'V1', input: true, max: 242 },
          { key: 'io', header: 'A1 (Io) [A]', meterId: 'A1', input: true, max: 13.6 },
          { key: 'ish', header: 'A2 (Ish) [A]', meterId: 'A2', input: true, max: 1.25 },
          { key: 'ia0', header: 'Ia0 [A]', compute: (r) => r.io - r.ish, fmt: 2 },
          { key: 'wc', header: 'Wc [W]', compute: (r, _own, cross) => r.v * r.io - (r.io - r.ish) ** 2 * raOf(cross), fmt: 1 },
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
          { formula: 'Constant loss Wc = V·Io − Ia0²·Ra  (Ra from Part C)', compute: ({ rows, allRows }) => {
              if (!rows.length) return null
              const ra = raOf(allRows)
              const wc = rows[0].v * rows[0].io - (rows[0].io - rows[0].ish) ** 2 * ra
              return `= ${round(wc)} W${partCRa(allRows) !== null ? '' : ' (Ra assumed 0.8 Ω)'}`
            } },
          { formula: 'As motor at I = 10 A: Ia = I − Ish; %ηm = [VI − (Wc + Ia²Ra)] / VI × 100', compute: ({ rows, allRows }) => {
              if (!rows.length) return null
              const ra = raOf(allRows)
              const wc = rows[0].v * rows[0].io - (rows[0].io - rows[0].ish) ** 2 * ra
              const ia = 10 - rows[0].ish
              return `= ${round((rows[0].v * 10 - (wc + ia * ia * ra)) / (rows[0].v * 10) * 100)}%`
            } },
          { formula: 'As generator at I = 10 A: Ia = I + Ish; %ηg = VI / (VI + Wc + Ia²Ra) × 100', compute: ({ rows, allRows }) => {
              if (!rows.length) return null
              const ra = raOf(allRows)
              const wc = rows[0].v * rows[0].io - (rows[0].io - rows[0].ish) ** 2 * ra
              const ia = 10 + rows[0].ish
              return `= ${round((rows[0].v * 10) / (rows[0].v * 10 + wc + ia * ia * ra) * 100)}%`
            } },
        ],
        why: [
          'Wc bundles iron + friction + windage as constant losses — valid only while V and speed stay rated.',
          'Indirect test: full-load efficiency of a big machine from a tiny no-load input — no brake, no heating.',
          'Motor and generator efficiencies differ because Ia flips sign relative to Ish.',
          'Ra comes from your Part C readings — without measuring it, Wc and both efficiencies assume 0.8 Ω.',
        ],
      },
      graph: {
        id: 'eta-curves',
        title: '%η vs Output — Generator & Motor',
        why: [
          'How to plot: pick load currents I across the range, compute Ia and losses = Wc + Ia²Ra for each, then η — every point is predetermined from your no-load Wc, no brake needed.',
          'Generator peaks higher than motor at the same Wc — its Ia is larger.',
          'The peak sits near where variable copper loss equals the constant Wc.',
        ],
        liveNote: (allRows) => {
          const r = allRows.swinburne?.[0]
          if (!r) return null
          const ra = raOf(allRows)
          const wc = r.v * r.io - (r.io - r.ish) ** 2 * ra
          const im = 10 - r.ish
          const ig = 10 + r.ish
          const em = ((r.v * 10 - (wc + im * im * ra)) / (r.v * 10)) * 100
          const eg = ((r.v * 10) / (r.v * 10 + wc + ig * ig * ra)) * 100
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
          { key: 'i', header: 'A2 (I)', meterId: 'A2', input: true, max: 13.6 },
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
        { bench: 'Belt fully loose, water in the brake drum; start and set rated speed.', why: 'Zero load at start; the water carries away the friction heat.' },
        { bench: 'Tighten the belt in steps to rated current; record V, I, speed, S1, S2.', why: 'Stepped loading traces the full performance curve.' },
        { bench: 'Note S1 and S2 from the two spring balances at each load step.', why: 'The belt tightens one side (S1) and slackens the other (S2); their difference × drum radius × 9.81 is the braking torque.' },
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
        title: 'Performance · Electrical · Mechanical characteristics',
        why: [
          'What they mean: Performance = efficiency vs output (how well input becomes output); Electrical = torque vs current; Mechanical = speed vs torque.',
          'How to plot: every table row gives one point per panel — Pout on X for performance, I on X for electrical, T on X for mechanical.',
          'Electrical: T vs I — a straight line through the origin, because shunt flux is constant (T ∝ Ia).',
          'Mechanical: N vs T — nearly flat with a slight droop; the shunt motor is a constant-speed machine.',
        ],
        live: [
          { x: 'pout', xLabel: 'Pout (W)', series: [{ key: 'eta', label: '%η vs Pout' }] },
          { x: 'i', xLabel: 'I (A)', series: [{ key: 't', label: 'T vs I' }] },
          { x: 't', xLabel: 'T (N·m)', series: [{ key: 'n', label: 'N vs T' }] },
        ],
      },
    },
    ra: {
      specs: {
        nameplate: [{ label: 'ARMATURE', value: 'Ra ≈ 0.8 Ω · measure at 24 V DC' }],
        measureFirst: [{ label: 'Rheostat', value: 'start at MAX resistance' }],
        stopLimit: 'Never feed the armature 220 V directly — use 24 V with the rheostat in series; take readings quickly, the winding heats at standstill',
      },
      circuitId: 'arm-resistance',
      table: {
        rowCount: 4,
        columns: [
          { key: 'ia', header: 'A1 (Ia) [A]', meterId: 'A1', input: true, max: 13.6 },
          { key: 'v', header: 'V1 (V) [V]', meterId: 'V1', input: true, max: 30 },
          { key: 'ra', header: 'Ra = V/Ia [Ω]', compute: (r) => (r.ia === 0 ? null : r.v / r.ia), fmt: 2 },
        ],
      },
      procedure: [
        { bench: 'Keep the rheostat at maximum resistance, use the 24 V DC supply, then close S1.', why: 'The armature is a fraction of an ohm — full 220 V would burn it in seconds.' },
        { bench: 'Cut resistance out until the current nears rated (13.6 A) and note A1 and V1 together, quickly.', why: 'At standstill the armature only heats — long readings drift the resistance up.' },
        { bench: 'Take 3–4 quick readings at different currents.', why: 'Averaging kills meter and brush-contact errors.' },
        { bench: 'Compute Ra = V/Ia per row and average.', why: 'Swinburne\u2019s Wc and every copper-loss line in this experiment are only as honest as this Ra.' },
      ],
      calculations: {
        items: [
          { formula: 'Ra = V / Ia (last row)', compute: ({ rows }) => rows.length && rows[rows.length - 1].ia > 0 ? `= ${round(rows[rows.length - 1].v / rows[rows.length - 1].ia)} Ω` : null },
          { formula: 'Ra (average of rows)', compute: ({ rows }) => {
              const ok = rows.filter((r) => r.ia > 0)
              if (!ok.length) return null
              return `= ${round(ok.reduce((s, r) => s + r.v / r.ia, 0) / ok.length)} Ω`
            } },
          { formula: 'Hot Ra ≈ 1.2 × cold Ra', compute: ({ rows }) => {
              const ok = rows.filter((r) => r.ia > 0)
              if (!ok.length) return null
              return `≈ ${round((ok.reduce((s, r) => s + r.v / r.ia, 0) / ok.length) * 1.2)} Ω`
            } },
        ],
        why: [
          'The armature is a fraction of an ohm — a 24 V supply keeps the current safe but still readable.',
          'Read fast: at standstill the winding heats and Ra climbs between readings.',
          'Swinburne\u2019s Wc picks up this Ra automatically — check the note under its calculation.',
        ],
      },
      graph: {
        id: 'ra-v-ia',
        title: 'V vs Ia — slope is Ra',
        why: [
          'Points should fall on a short straight line through the origin — the slope is the armature resistance.',
          'A line bending upward during the run means the winding is already warming.',
        ],
        live: [
          { x: 'ia', xLabel: 'Ia (A)', series: [
            { key: 'v', label: 'V (V)' },
          ] },
        ],
      },
    },
  },
}
