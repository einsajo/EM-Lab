import type { ExperimentModule } from '../types'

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
        columns: [
          { meterId: 'V1', header: 'V1 (Vo) [V]' },
          { meterId: 'A1', header: 'A1 (Io) [A]' },
          { meterId: 'W1', header: 'W1 (Wo × MF) [W]' },
        ],
        rows: [['115', '1.2', '32  (dial 16 × MF 2)']],
        sampleCount: 1,
      },
      procedure: [
        { bench: 'Variac at 0 V, HV open → MCB ON', why: 'No-load test energizes LV only — HV must float' },
        { bench: 'Raise variac slowly to exactly 115 V', why: 'Core flux must reach rated level for honest Wo' },
        { bench: 'Note Vo, Io, Wo → variac back to 0 V → MCB OFF', why: 'Zero-first habit before any supply change' },
      ],
      calculations: { items: [], why: [] },
      graph: { id: '', title: '', why: [] },
    },
    sc: {
      specs: {
        nameplate: [{ label: '1-PH TRANSFORMER', value: '3 kVA · 230/115 V · 50 Hz (K = 2)' }],
        measureFirst: [{ label: 'IHV rated', value: '13.0 A' }],
        stopLimit: 'Stop the instant A2 (Isc) hits rated 13.0 A (~5–10% of 230 V) · UPF (1.0) wattmeter',
      },
      circuitId: 'tf-sc',
      table: {
        columns: [
          { meterId: 'V2', header: 'V2 (Vsc) [V]' },
          { meterId: 'A2', header: 'A2 (Isc) [A]' },
          { meterId: 'W2', header: 'W2 (Wsc × MF) [W]' },
        ],
        rows: [['14', '13.0', '95']],
        sampleCount: 1,
      },
      procedure: [
        { bench: 'Variac at 0 V, short LV firmly → MCB ON', why: 'SC test needs the secondary dead-shorted' },
        { bench: 'Raise variac slowly, watching A2, until Isc = 13.0 A', why: 'Rated current arrives at only ~5–10% voltage — overshoot cooks the winding' },
        { bench: 'Note Vsc, Isc, Wsc → variac to 0 V → MCB OFF', why: 'Read fast — the winding is carrying full rated current' },
      ],
      calculations: { items: [], why: [] },
      graph: { id: '', title: '', why: [] },
    },
  },
  sharedCalcGraph: {
    calculations: {
      items: [
        { formula: 'cos φ0 = Wo / (Vo·Io)', sample: '32 / (115 × 1.2) = 0.232' },
        { formula: 'R0 = Vo / (Io·cos φ0)', sample: '= 413 Ω' },
        { formula: 'X0 = Vo / (Io·sin φ0)', sample: '= 98.5 Ω' },
        { formula: 'Z02 = Vsc / Isc', sample: '14 / 13 = 1.08 Ω' },
        { formula: 'R02 = Wsc / Isc²', sample: '95 / 13² = 0.56 Ω' },
        { formula: 'X02 = √(Z02² − R02²)', sample: '= 0.92 Ω' },
        { formula: 'R01 = R02 / K² · X01 = X02 / K²', sample: '0.14 Ω · 0.23 Ω' },
        { formula: '%η (x=1, 0.8 PF) = x·kVA·cosφ / (x·kVA·cosφ + Wo + x²Wsc) × 100', sample: '= 95.0%' },
        { formula: '%Reg = I1(R01·cosφ ± X01·sinφ) / V1 × 100', sample: '+ lag · − lead' },
        { formula: 'Zero-reg PF: tan φ = R01 / X01 (leading)', sample: '' },
      ],
      why: [
        'Wo ≈ pure iron loss (flux at rated Vo, copper loss negligible at Io).',
        'Wsc ≈ pure full-load copper loss (flux at ~5% is negligible).',
        'Viva trap: R0, X0 belong to the LV side; Z02 to the HV side — divide by K², never mix.',
        'Efficiency peaks when Wo = x²·Wsc — iron loss equals variable copper loss.',
      ],
    },
    graph: {
      id: 'tf-combined-curves',
      title: '%η vs Output (0.8 PF) · %Reg vs PF',
      why: [
        'η peaks where Wi = Wcu — the OC/SC numbers you just measured locate that peak.',
        'Regulation line crosses zero on the LEADING PF side — capacitive load can over-volt the secondary.',
      ],
    },
  },
}
