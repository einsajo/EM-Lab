import type { MachineModule } from './types'

/**
 * Machines module content — 4-Block Workbench layout per family.
 * Copy rules: B.Tech register, crisp lines, zero paragraphs.
 */
export const MACHINE_MODULES: MachineModule[] = [
  {
    id: 'dc-machines',
    title: 'DC Machines',
    selector: {
      kind: 'pills+mode-toggle',
      options: [
        { id: 'shunt', label: 'Shunt' },
        { id: 'series', label: 'Series' },
        { id: 'compound', label: 'Compound' },
      ],
    },
    circuits: {
      shunt: {
        component: 'dc',
        label: 'Shunt',
        spec: {
          winding: 'Field F1–F2 across supply — fine wire, many turns',
          behavior: 'Steady speed under load',
          use: 'Fans, lathes, conveyors',
        },
      },
      series: {
        component: 'dc',
        label: 'Series',
        spec: {
          winding: 'Field Y1–Y2 in series with armature — thick wire, few turns',
          behavior: 'High starting torque',
          use: 'Traction, cranes, hoists',
        },
      },
      compound: {
        component: 'dc',
        label: 'Compound',
        spec: {
          winding: 'Shunt + series fields (short / long-shunt)',
          behavior: 'Balanced starting torque & speed regulation',
          use: 'Rolling mills, elevators',
        },
      },
    },
    parts: [
      { name: 'Yoke', line: 'Outer frame: supports poles and closes the flux return path.' },
      { name: 'Poles & Field Windings', line: 'Laminated steel cores + copper coils set the main flux; interpoles cut commutation sparking.' },
      { name: 'Armature Core & Windings', line: 'Slotted laminated rotor — EMF induced (generator) or torque produced (motor).' },
      { name: 'Commutator & Brushes', line: 'Mica-insulated copper segments + carbon brushes: a mechanical rectifier.' },
    ],
    equations: [
      { formula: 'E = (Φ·P·Z·N) / (60·A)', key: 'A = P (lap) · A = 2 (wave)' },
      { formula: 'Eb = V − Ia·Ra', key: 'Motor — back-EMF opposes V', dynamic: 'dc-mode' },
      { formula: 'T = k·Φ·Ia  ·  N = k′·Eb/Φ', key: 'Torque and speed handles' },
    ],
    losses: ['Copper (I²R)', 'Core (Hysteresis + Eddy)', 'Mechanical (Friction/Windage)', 'Brush Contact', 'Stray Load'],
    preflight: [
      'Starter handle at OFF',
      'Field rheostat at MIN resistance (Shunt)',
      'Mechanical load coupled (Series)',
      'DPST / MCB OFF while wiring',
    ],
    traps: [
      'Never start a DC Series motor on no-load — flux collapses and speed runs away.',
      'Never open the Shunt field circuit while running — same runaway mechanism.',
    ],
  },
  {
    id: 'transformer-1ph',
    title: 'Transformers',
    selector: {
      kind: 'pills',
      options: [
        { id: 'two-winding', label: 'Two-Winding (LV / HV)' },
        { id: 'equiv', label: 'Equivalent Circuit' },
      ],
    },
    circuits: {
      'two-winding': {
        component: 'xf-two',
        label: 'Two-Winding (LV / HV)',
        spec: {
          winding: 'LV: thick wire, few turns · HV: thin wire, many turns',
          behavior: 'Alternating flux links both windings',
          use: 'Lab supplies, isolation, ratio tests',
        },
      },
      equiv: {
        component: 'xf-eq',
        label: 'Equivalent Circuit',
        spec: {
          winding: 'R0·X0 magnetizing branch + R01·X01 series branch',
          behavior: 'OC test → shunt branch; SC test → series impedance',
          use: 'Regulation & efficiency calculation',
        },
      },
    },
    parts: [
      { name: 'CRGO Laminated Core', line: 'Insulated silicon-steel laminations: low-reluctance flux path, low eddy + hysteresis loss.' },
      { name: 'LV Winding', line: 'Thick conductor, fewer turns, placed closer to the core for easier insulation.' },
      { name: 'HV Winding', line: 'Thin conductor, more turns, wound concentrically over LV.' },
      { name: 'Bushings & Polarity', line: 'Marked LV / HV terminals; polarity dots mark in-phase induced EMFs.' },
    ],
    equations: [
      { formula: 'E = 4.44·f·N·Φm', key: 'RMS EMF per winding' },
      { formula: 'V1/V2 = N1/N2 = I2/I1 = K', key: 'Transformation ratio' },
      { formula: '%Reg = (I2·R02·cosφ ± I2·X02·sinφ)/V2 × 100', key: '+ lagging PF · − leading PF' },
      { formula: 'ηmax when Wi = Wcu', key: 'Iron loss = copper loss' },
    ],
    losses: ['Core / Iron (constant)', 'Copper (variable I²R)', 'Stray', 'Dielectric'],
    preflight: [
      'Variac knob at 0 V',
      'Correct side selected (OC on LV, SC on HV)',
      'LPF wattmeter for OC / UPF for SC',
    ],
    traps: [
      'SC test: ~5–10 % rated voltage already drives full rated current — never apply full 230 V to a shorted transformer.',
      'Never feed DC to a transformer — zero inductive reactance burns the winding in seconds.',
    ],
  },
  {
    id: 'induction-machines',
    title: 'Induction Machines',
    selector: {
      kind: 'pills',
      options: [
        { id: 'cage', label: '3-Ph Squirrel Cage' },
        { id: 'slip', label: '3-Ph Slip Ring' },
        { id: '1ph', label: '1-Ph IM' },
      ],
    },
    circuits: {
      cage: {
        component: 'im-cage',
        label: '3-Ph Squirrel Cage',
        note: 'Rotor: shorted bars — nothing to connect. Start via Star-Delta or autotransformer starter.',
        spec: {
          winding: 'Stator 3-ph U1-U2, V1-V2, W1-W2 · rotor bars shorted',
          behavior: 'Rugged, low starting torque',
          use: 'Pumps, fans, blowers — via Star-Delta or Autotransformer',
        },
      },
      slip: {
        component: 'im-slip',
        label: '3-Ph Slip Ring',
        note: 'Rotor out via K–L–M rings — add external R at start for torque and speed control.',
        spec: {
          winding: 'Wound rotor brought out via slip rings K–L–M',
          behavior: 'High starting torque + speed control via rotor R',
          use: 'Cranes, mills, hoists',
        },
      },
      '1ph': {
        component: 'im-1ph',
        label: '1-Ph IM',
        note: 'Auxiliary winding + capacitor creates the phase split — not self-starting without it.',
        spec: {
          winding: 'Main U1–U2 + auxiliary Z1–Z2 with capacitor & switch',
          behavior: 'Not self-starting without phase split',
          use: 'Fans, washing machines, small pumps',
        },
      },
    },
    parts: [
      { name: 'Stator Core & 3-Ph Winding', line: 'Laminated slotted frame producing the rotating magnetic field at Ns.' },
      { name: 'Squirrel Cage Rotor', line: 'Skewed bars permanently shorted by end rings — no brushes, zero maintenance.' },
      { name: 'Wound Rotor & Slip Rings', line: 'Star-connected rotor winding to 3 rings for external starting resistance.' },
      { name: 'Air Gap', line: 'Kept minimal — larger gap means more magnetizing current and worse PF.' },
    ],
    equations: [
      { formula: 'Ns = 120·f / P', key: 'Synchronous speed, RPM' },
      { formula: 's = (Ns − N) / Ns', key: 's = 1 at standstill · 0.02–0.05 full load' },
      { formula: 'fr = s·f', key: 'Rotor current frequency' },
      { formula: 'Pg : Pcu : Pm = 1 : s : (1 − s)', key: 'Air-gap power split' },
    ],
    losses: ['Stator Copper', 'Rotor Copper (s·Pg)', 'Core (Stator)', 'Friction & Windage'],
    preflight: [
      'Starter at START / rotor resistance at MAX (Slip Ring)',
      'Brake drum belt completely loose',
      'Cooling water in brake drum (load test)',
    ],
    traps: [
      'Reverse direction by swapping any TWO supply phases — never all three.',
      'Blocked-rotor test: raise voltage slowly with the variac — full voltage overheats the stalled rotor immediately.',
    ],
  },
  {
    id: 'synchronous-machines',
    title: 'Synchronous Machines',
    selector: {
      kind: 'pills',
      options: [
        { id: 'alternator', label: '3-Ph Alternator' },
        { id: 'motor', label: 'Synchronous Motor' },
      ],
    },
    circuits: {
      alternator: {
        component: 'sync',
        label: '3-Ph Alternator',
        spec: {
          winding: 'Armature R-Y-B star (+N) · DC field F1–F2 on rotor',
          behavior: 'f locked strictly to speed',
          use: 'Lab alternator sets, grid generation',
        },
      },
      motor: {
        component: 'sync',
        label: 'Synchronous Motor',
        spec: {
          winding: '3-ph AC stator + DC rotor excitation',
          behavior: 'Constant Ns; PF set by field current',
          use: 'PF correction, constant-speed drives',
        },
      },
    },
    parts: [
      { name: 'Stationary Armature (Stator)', line: 'HV 3-phase windings stationary — easier insulation, heavy-current tapping without slip rings.' },
      { name: 'Rotating DC Field (Rotor)', line: 'Salient-pole (low speed) or cylindrical (turbo), excited via 2 DC slip rings.' },
      { name: 'Exciter (DC Supply)', line: 'Controlled DC field current If — sets terminal voltage (alternator) or PF (motor).' },
      { name: 'Damper Windings', line: 'Shorted bars in pole faces: damp hunting, assist motor starting.' },
    ],
    equations: [
      { formula: 'f = P·Ns / 120', key: 'Frequency locked to speed' },
      { formula: 'Eph = 4.44·f·Φ·Tph·Kp·Kd', key: 'Generated phase EMF' },
      { formula: 'Zs = Ra + j·Xs', key: 'Ef = V + Ia·Zs (EMF method)' },
    ],
    losses: ['Armature Copper', 'Field Excitation (If²·Rf)', 'Core', 'Mechanical', 'Stray'],
    preflight: [
      'DC field rheostat at MAX resistance (zero excitation)',
      'Prime mover at rated Ns',
      'Synchronizing lamps / synchroscope verified before closing the bus switch',
    ],
    traps: [
      'Never close the synchronizing switch unless voltage, frequency, phase sequence AND phase angle all match — out-of-phase paralleling means violent shock and huge circulating current.',
    ],
  },
]
