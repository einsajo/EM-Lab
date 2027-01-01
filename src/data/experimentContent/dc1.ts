import type { ExperimentModule, ObsRow } from '../types'

const round = (v: number, p = 100): number => Math.round(v * p) / p

/** Mean of per-row V/If, ignoring zero-current rows. */
const avgRsh = (rows: ObsRow[]): number | null => {
  const ok = rows.filter((r) => r.if > 0)
  if (!ok.length) return null
  return ok.reduce((s, r) => s + r.v / r.if, 0) / ok.length
}

/** Rsh from the Part C readings, when entered. */
const partCRsh = (allRows: Record<string, ObsRow[]>): number | null =>
  allRows.rsh ? avgRsh(allRows.rsh) : null

/**
 * Build-up voltage: where the OCC crosses the Rsh line (Eo = If·Rsh).
 * Interpolates inside the crossing segment; null when the OCC stays
 * above the Rsh line everywhere (builds past the last reading).
 */
const buildupVoltage = (rows: ObsRow[], rsh: number): number | null => {
  const pts = [...rows].sort((a, b) => a.if - b.if)
  for (let i = 1; i < pts.length; i++) {
    const d0 = pts[i - 1].eo - pts[i - 1].if * rsh
    const d1 = pts[i].eo - pts[i].if * rsh
    if (d0 * d1 <= 0) {
      const t = d0 === d1 ? 0 : d0 / (d0 - d1)
      return (pts[i - 1].if + t * (pts[i].if - pts[i - 1].if)) * rsh
    }
  }
  return null
}

/** DC-1: OCC and Load Test on Self-Excited DC Shunt Generator. */
export const DC1: ExperimentModule = {
  parts: {
    occ: {
      specs: {
        nameplate: [{ label: 'M–G SET', value: '220 V · 3 kW · 1500 RPM' }],
        measureFirst: [
          { label: 'Rsh (field)', value: 'measure in Part C (V–I) first' },
          { label: 'Speed', value: 'hold rated 1500 RPM' },
        ],
        stopLimit: 'Take the curve up to 1.25 × rated voltage (~275 V) at constant rated speed',
      },
      circuitId: 'occ',
      table: {
        rowCount: 6,
        columns: [
          { key: 'if', header: 'A1 (If) [A]', meterId: 'A1', input: true, max: 1.25 },
          { key: 'eo', header: 'V1 (Eo) [V]', meterId: 'V1', input: true, max: 275 },
          { key: 'e2', header: 'E2 at 1200 RPM [V]', compute: (r) => r.eo * (1200 / 1500), fmt: 1 },
        ],
      },
      procedure: [
        { bench: 'Run the set at rated speed (1500 RPM) with field switch S2 open.', why: 'The field circuit stays out until the machine is at speed.' },
        { bench: 'Note the residual voltage with zero field current.', why: 'Residual magnetism is what starts self-excitation.' },
        { bench: 'Close S2, raise field current slowly in one direction only, up to 1.25 × rated voltage.', why: 'Reversing direction drags hysteresis error into the curve.' },
        { bench: 'Record field current and generated voltage each step; compute voltage at 1200 RPM for the lower curve.', why: 'At the same field current, voltage scales directly with speed.' },
      ],
      calculations: {
        items: [
          { formula: 'E2 = E1 × (N2 / N1)', compute: ({ rows }) => rows.length ? `= ${round(rows[rows.length - 1].eo * 0.8)} V` : null },
          { formula: 'Critical resistance Rc = E1 / If (linear region)', compute: ({ rows }) => rows.length && rows[rows.length - 1].if > 0 ? `= ${round(rows[rows.length - 1].eo / rows[rows.length - 1].if)} Ω` : null },
          { formula: 'Max built-up voltage where OCC meets the Rsh line (Rsh from Part C)', compute: ({ rows, allRows }) => {
              const rsh = partCRsh(allRows)
              if (rsh === null || rows.length < 2) return null
              const v = buildupVoltage(rows, rsh)
              return v !== null
                ? `≈ ${round(v)} V`
                : `> ${round(Math.max(...rows.map((r) => r.eo)))} V (builds past your last reading)`
            } },
          { formula: 'Critical speed Nc = (Rsh / Rc) × N1  (Rsh from Part C)', compute: ({ rows, allRows }) => {
              if (!rows.length || rows[rows.length - 1].if <= 0) return null
              const rc = rows[rows.length - 1].eo / rows[rows.length - 1].if
              const measured = partCRsh(allRows)
              const rsh = measured ?? 220
              return `= ${round((rsh / rc) * 1500)} RPM${measured !== null ? '' : ' (Rsh assumed 220 Ω)'}`
            } },
        ],
        why: [
          'Rc is the slope of the linear part of the OCC — field resistance must stay below it to build voltage.',
          'Below the critical speed the machine will not self-excite at any field setting.',
          'The OCC is only honest at constant speed — check the tachometer before every reading.',
          'Rsh comes from your Part C readings — without measuring it, Nc and the built-up voltage are only estimates with an assumed 220 Ω.',
          'The built-up voltage is where self-excitation settles: the OCC and the Rsh line meet there — steeper Rsh line, lower ceiling.',
        ],
      },
      graph: {
        id: 'occ-curves',
        title: 'Eo vs If at 1500 RPM and 1200 RPM',
        why: [
          'The 1500 RPM curve sits above the 1200 RPM curve — voltage is proportional to speed at the same field current.',
          'The knee flattens as the poles saturate — past it, more field current buys almost no voltage.',
          'Draw the critical-resistance line from the origin as a tangent to the straight (linear) part of the OCC — its slope E/If is Rc.',
          'Now draw the Rsh line from the origin with slope = your measured Rsh (Part C). It must stay BELOW the Rc tangent, else the machine cannot build voltage.',
          'The two lines are how you prove self-excitation in the viva — Rsh + rheostat setting decides which side you land on.',
        ],
        live: [
          { x: 'if', xLabel: 'If (A)', series: [
            { key: 'eo', label: 'Eo at 1500 RPM' },
            { key: 'e2', label: 'E2 at 1200 RPM' },
          ] },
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
        stopLimit: 'Stop loading at rated current (13.6 A)',
      },
      circuitId: 'dc-load',
      table: {
        rowCount: 5,
        columns: [
          { key: 'if', header: 'A1 (If) [A]', meterId: 'A1', input: true },
          { key: 'il', header: 'A2 (IL) [A]', meterId: 'A2', input: true, max: 13.6 },
          { key: 'ia', header: 'Ia = IL+If [A]', compute: (r) => r.il + r.if, fmt: 2 },
          { key: 'vt', header: 'V1 (Vt) [V]', meterId: 'V1', input: true, max: 275 },
          { key: 'eg', header: 'Eg [V]', compute: (r) => r.vt + (r.il + r.if) * 0.8, fmt: 1 },
        ],
      },
      procedure: [
        { bench: 'Build the generator to rated 220 V at rated speed (1500 RPM).', why: 'Sets the no-load reference before any load touches it.' },
        { bench: 'Load in steps up to rated current (13.6 A), holding speed at 1500 RPM.', why: 'Speed sag would distort the generated EMF if not corrected.' },
        { bench: 'Read field current, load current and terminal voltage each step.', why: 'These three carry the whole characteristic.' },
        { bench: 'Unload fully before switching off.', why: 'Prevents a switching arc at the load contactor.' },
      ],
      calculations: {
        items: [
          { formula: 'Ia = IL + If', compute: ({ rows }) => rows.length ? `= ${round(rows[rows.length - 1].il + rows[rows.length - 1].if, 1000)} A` : null },
          { formula: 'Eg = Vt + Ia·Ra', compute: ({ rows }) => {
              if (!rows.length) return null
              const r = rows[rows.length - 1]
              return `= ${round(r.vt + (r.il + r.if) * 0.8)} V`
            } },
          { formula: 'Armature resistance drop (Ia·Ra) at full load', compute: ({ rows }) => rows.length ? `= ${round((rows[rows.length - 1].il + rows[rows.length - 1].if) * 0.8)} V` : null },
          { formula: 'Armature reaction drop at full load = E0 − Eg (E0 = no-load row)', compute: ({ rows }) => {
              if (rows.length < 2) return null
              const r = rows[rows.length - 1]
              return `= ${round(rows[0].vt - (r.vt + (r.il + r.if) * 0.8))} V`
            } },
        ],
        why: [
          'The gap between no-load voltage and Eg at load is armature-reaction demagnetization, not copper drop.',
          'Internal characteristic (Eg vs Ia) droops harder than external (Vt vs IL) — Vt loses both Ia·Ra and armature reaction.',
          'Read the AR drop against the no-load row at the same field setting, never from the external curve.',
        ],
      },
      graph: {
        id: 'load-curves',
        title: 'External (Vt vs IL) and Internal (Eg vs IL)',
        why: [
          'The gap between the two curves at any load is the armature-reaction drop.',
          'External falls harder — it stacks armature reaction on top of the Ia·Ra copper drop.',
        ],
        live: [
          { x: 'il', xLabel: 'IL (A)', series: [
            { key: 'vt', label: 'Vt (external)' },
            { key: 'eg', label: 'Eg (internal)' },
          ] },
        ],
      },
    },
    rsh: {
      specs: {
        nameplate: [{ label: 'SHUNT FIELD', value: '220 V · Rsh ≈ 220 Ω · If ≈ 1 A' }],
        measureFirst: [{ label: 'Rheostat', value: 'start at MAX resistance' }],
        stopLimit: 'Do not exceed rated field current (~1 A) — the winding overheats fast at low resistance',
      },
      circuitId: 'field-resistance',
      table: {
        rowCount: 4,
        columns: [
          { key: 'if', header: 'A1 (If) [A]', meterId: 'A1', input: true },
          { key: 'v', header: 'V1 (V) [V]', meterId: 'V1', input: true, max: 220 },
          { key: 'rsh', header: 'Rsh = V/If [Ω]', compute: (r) => (r.if === 0 ? null : r.v / r.if), fmt: 1 },
        ],
      },
      procedure: [
        { bench: 'Keep the rheostat at maximum resistance, then close S1.', why: 'Maximum resistance limits the first current rush into the winding.' },
        { bench: 'Cut resistance out slowly and note A1 and V1 together at each step.', why: 'Only simultaneous V–I pairs give a valid ratio.' },
        { bench: 'Take 3–4 readings up to rated field current (~1 A).', why: 'More readings spread out random meter error.' },
        { bench: 'Compute Rsh = V/If for each row and average.', why: 'Averaging cancels meter and contact errors.' },
        { bench: 'Note the average Rsh before leaving — the OCC part uses it for Rc and critical speed.', why: 'Those calculations are only as honest as this measured value.' },
      ],
      calculations: {
        items: [
          { formula: 'Rsh = V / If (last row)', compute: ({ rows }) => rows.length && rows[rows.length - 1].if > 0 ? `= ${round(rows[rows.length - 1].v / rows[rows.length - 1].if)} Ω` : null },
          { formula: 'Rsh (average of rows)', compute: ({ rows }) => {
              const a = avgRsh(rows)
              return a !== null ? `= ${round(a)} Ω` : null
            } },
          { formula: 'Rated If ≈ 220 / Rsh', compute: ({ rows }) => {
              const a = avgRsh(rows)
              return a !== null && a > 0 ? `≈ ${round(220 / a, 1000)} A` : null
            } },
        ],
        why: [
          'The winding is a fixed resistor — V/If should come out nearly the same at every step.',
          'If Rsh climbs across readings, the winding is heating up; work fast and average.',
          'You need this Rsh for the OCC run — the field circuit total must stay below the critical resistance.',
        ],
      },
      graph: {
        id: 'rsh-v-if',
        title: 'V vs If — slope is Rsh',
        why: [
          'Points should fall on a straight line through the origin — its slope is the field resistance.',
          'A line that bends upward means the winding warmed during the run.',
        ],
        live: [
          { x: 'if', xLabel: 'If (A)', series: [
            { key: 'v', label: 'V (V)' },
          ] },
        ],
      },
    },
  },
}
