import type { ExperimentModule } from '../types'

const round = (v: number, p = 100): number => Math.round(v * p) / p

function scZ(rows: import('../types').ObsRow[]): { z02: number; r02: number; x02: number } | null {
  if (!rows.length) return null
  const r = rows[rows.length - 1]
  const z02 = r.vsc / r.isc
  const r02 = r.wsc / (r.isc * r.isc)
  const x02 = Math.sqrt(Math.max(z02 * z02 - r02 * r02, 0))
  return { z02, r02, x02 }
}

/** TF-1: OC and SC Test on 1-Ph Transformer (3 kVA, 230/115 V, 50 Hz). */
export const TF1: ExperimentModule = {
  parts: {
    oc: {
      specs: {
        nameplate: [{ label: '1-PH TRANSFORMER', value: '3 kVA · 230/115 V · 50 Hz (K = 2)' }],
        measureFirst: [
          { label: 'ILV rated', value: '26.1 A' },
          { label: 'IHV rated', value: '13.0 A' },
        ],
        stopLimit: 'Apply exact rated LV voltage (115 V) with HV open · LPF (0.2) wattmeter only',
      },
      circuitId: 'tf-oc',
      table: {
        rowCount: 1,
        columns: [
          { key: 'vo', header: 'V1 (Vo) [V]', meterId: 'V1', input: true, max: 126.5 },
          { key: 'io', header: 'A1 (Io) [A]', meterId: 'A1', input: true, max: 26.1 },
          { key: 'wo', header: 'W1 (Wo × MF) [W]', meterId: 'W1', input: true, max: 3000 },
        ],
      },
      procedure: [
        { bench: 'HV open, variac at zero; switch on and raise to exactly 115 V (rated LV).', why: 'The no-load test energizes LV only — HV must float.' },
        { bench: 'Read Vo, Io and the LPF wattmeter.', why: 'No-load current lags by ~85° — only an LPF meter reads it honestly.' },
        { bench: 'Return the variac to zero before switching off.', why: 'Zero-first habit before any supply change.' },
      ],
      calculations: { items: [], why: [] },
      graph: { id: '', title: '', why: [] },
    },
    sc: {
      specs: {
        nameplate: [{ label: '1-PH TRANSFORMER', value: '3 kVA · 230/115 V · 50 Hz (K = 2)' }],
        measureFirst: [{ label: 'IHV rated', value: '13.0 A' }],
        stopLimit: 'Stop the instant HV current hits rated 13.0 A (~5–10% of 230 V) · UPF (1.0) wattmeter',
      },
      circuitId: 'tf-sc',
      table: {
        rowCount: 1,
        columns: [
          { key: 'vsc', header: 'V2 (Vsc) [V]', meterId: 'V2', input: true, max: 23 },
          { key: 'isc', header: 'A2 (Isc) [A]', meterId: 'A2', input: true, max: 13 },
          { key: 'wsc', header: 'W2 (Wsc × MF) [W]', meterId: 'W2', input: true, max: 3000 },
        ],
      },
      procedure: [
        { bench: 'Short LV firmly, variac at zero; switch on.', why: 'The short-circuit test needs the secondary dead-shorted.' },
        { bench: 'Raise voltage slowly until HV current hits rated 13.0 A — about 5–10% of 230 V.', why: 'Rated current arrives at a few percent of voltage — overshoot cooks the winding.' },
        { bench: 'Read Vsc, Isc and Wsc quickly, then return the variac to zero.', why: 'The winding is carrying full rated current — do not sit on it.' },
      ],
      calculations: { items: [], why: [] },
      graph: { id: '', title: '', why: [] },
    },
  },
  sharedCalcGraph: {
    calculations: {
      items: [
        { formula: 'cos φ0 = Wo / (Vo·Io)', compute: ({ allRows }) => {
            const r = allRows.oc?.[0]
            return r ? `= ${round(r.wo / (r.vo * r.io), 1000)}` : null
          } },
        { formula: 'R0 = Vo / (Io·cos φ0)', compute: ({ allRows }) => {
            const r = allRows.oc?.[0]
            return r ? `= ${round(r.vo / (r.io * (r.wo / (r.vo * r.io))))} Ω` : null
          } },
        { formula: 'X0 = Vo / (Io·sin φ0)', compute: ({ allRows }) => {
            const r = allRows.oc?.[0]
            if (!r) return null
            const cos = r.wo / (r.vo * r.io)
            const sin = Math.sqrt(Math.max(1 - cos * cos, 0))
            return `= ${round(r.vo / (r.io * sin))} Ω`
          } },
        { formula: 'Z02 = Vsc / Isc', compute: ({ allRows }) => {
            const z = scZ(allRows.sc ?? [])
            return z ? `= ${round(z.z02)} Ω` : null
          } },
        { formula: 'R02 = Wsc / Isc²', compute: ({ allRows }) => {
            const z = scZ(allRows.sc ?? [])
            return z ? `= ${round(z.r02)} Ω` : null
          } },
        { formula: 'X02 = √(Z02² − R02²)', compute: ({ allRows }) => {
            const z = scZ(allRows.sc ?? [])
            return z ? `= ${round(z.x02)} Ω` : null
          } },
        { formula: 'R01 = R02 / K² · X01 = X02 / K² (K = 2)', compute: ({ allRows }) => {
            const z = scZ(allRows.sc ?? [])
            return z ? `= ${round(z.r02 / 4, 1000)} Ω · ${round(z.x02 / 4, 1000)} Ω` : null
          } },
        { formula: 'R0(HV) = R0·K² · X0(HV) = X0·K² (K = 2)', compute: ({ allRows }) => {
            const r = allRows.oc?.[0]
            if (!r) return null
            const cos = r.wo / (r.vo * r.io)
            const sin = Math.sqrt(Math.max(1 - cos * cos, 0))
            return `= ${round((r.vo / (r.io * cos)) * 4)} Ω · ${round((r.vo / (r.io * sin)) * 4)} Ω`
          } },
        { formula: '%η (x = 1, 0.8 PF) = 3000·0.8 / (3000·0.8 + Wo + Wsc) × 100', compute: ({ allRows }) => {
            const o = allRows.oc?.[0]
            const s = allRows.sc?.[0]
            if (!o || !s) return null
            return `= ${round((2400 / (2400 + o.wo + s.wsc)) * 100)}%`
          } },
        { formula: '%Reg = I1(R01·cosφ ± X01·sinφ) / V1 × 100 (+ lag · − lead)' },
        { formula: 'Zero-reg PF = X01 / Z01 (leading)', compute: ({ allRows }) => {
            const z = scZ(allRows.sc ?? [])
            return z ? `= ${round(z.x02 / z.z02, 1000)} leading` : null
          } },
        { formula: 'Max-η load from x² = Wo / Wsc', compute: ({ allRows }) => {
            const o = allRows.oc?.[0]
            const s = allRows.sc?.[0]
            if (!o || !s || s.wsc <= 0) return null
            const x = Math.sqrt(o.wo / s.wsc)
            return `x = ${round(x, 1000)} · output ${round(x * 3000)} W`
          } },
        { formula: 'ηmax = x·2400 / (x·2400 + 2·Wo) × 100', compute: ({ allRows }) => {
            const o = allRows.oc?.[0]
            const s = allRows.sc?.[0]
            if (!o || !s || s.wsc <= 0) return null
            const x = Math.sqrt(o.wo / s.wsc)
            return `= ${round(((x * 2400) / (x * 2400 + 2 * o.wo)) * 100)}%`
          } },
      ],
      why: [
        'Wo ≈ pure iron loss (rated flux, negligible copper loss at Io).',
        'Wsc ≈ pure full-load copper loss (flux at ~5% is negligible).',
        'R0, X0 belong to the LV side; Z02, R02, X02 to the HV side — refer across K², never mix sides.',
        'Efficiency peaks where Wo = x²·Wsc — iron loss equals variable copper loss.',
      ],
    },
    graph: {
      id: 'tf-combined-curves',
      title: '%Reg vs PF (full load) · %η vs Output (0.8 PF)',
      paramId: 'tf-predetermined',
      why: [
        'Both curves are predetermined from your two readings: R01 and X01 (from SC) feed the regulation curve at full load; Wo (OC) and Wsc (SC) feed the efficiency curve — no actual loading needed.',
        'The η peak sits where iron loss equals copper loss — your OC and SC numbers locate it.',
        'Regulation crosses zero on the leading-PF side — a capacitive load can over-volt the secondary.',
      ],
    },
  },
}
