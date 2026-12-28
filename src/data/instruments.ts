import type { Instrument } from './types'

/**
 * The 7 bench instruments of spec_phase1 §3.
 * Every rule answers the practical "why?" at the bench — no textbook walls.
 */
export const INSTRUMENTS: Instrument[] = [
  {
    id: 'ammeter',
    name: 'Ammeter (MC & MI)',
    tagline: 'Goes in series — it must carry the exact current you want to know.',
    benchRules: [
      'Always connect in SERIES with the load, never across it.',
      'Internal resistance is near zero — across the supply it is a short circuit.',
      'MC (moving coil) reads DC only; MI (moving iron) reads AC or DC.',
      'Dual range 5A/10A: on the 10A pin a 0–5 scale reads half — multiply by 2.',
      'Check the pin before energizing: multiplying factor = range used / scale marking.',
    ],
    labTrap: {
      title: 'Parallel = burnt coil',
      detail:
        'An ammeter across the supply is a near short through a hair-thin shunt. The fuse or the coil goes first, in under a second. Wire in series, then re-check the range pin before the MCB goes ON.',
    },
    terminals: [
      {
        id: 'COM (−)',
        winding: 'Common return',
        note: 'Return lead to the load. On MC meters this is the negative terminal — mind DC polarity.',
      },
      {
        id: '5A',
        winding: 'Low-range pin',
        note: 'Use for currents up to 5A. The 0–5 scale reads directly (multiplying factor 1).',
      },
      {
        id: '10A',
        winding: 'High-range pin',
        note: 'Same movement, bigger shunt. On a 0–5 marked scale every reading doubles — MF = 2.',
      },
    ],
  },
  {
    id: 'voltmeter',
    name: 'Voltmeter (MC & MI)',
    tagline: 'Goes in parallel — it must feel the voltage without drinking current.',
    benchRules: [
      'Always connect in PARALLEL across the points whose voltage you want.',
      'Internal resistance is very high — it draws almost no current.',
      'Start on the highest range, then step down for a healthy deflection.',
      'MC for DC circuits (watch polarity), MI for AC/DC.',
      'Range first, connect second: a 150V meter on a 230V bus pegs instantly.',
    ],
    labTrap: {
      title: 'Why high resistance?',
      detail:
        'A voltmeter in parallel forms a divider with your circuit. Low resistance would drag the node down and the meter would read its own lie. High resistance keeps the circuit honest — that is also why a series-connected voltmeter nearly kills the circuit current.',
    },
    terminals: [
      {
        id: 'COM (−)',
        winding: 'Common',
        note: 'Reference side of the measurement. Negative terminal on DC (MC) meters.',
      },
      {
        id: '150V',
        winding: 'Low range',
        note: 'For readings up to 150V — best deflection accuracy in the top two-thirds of scale.',
      },
      {
        id: '300V',
        winding: 'High range',
        note: 'Start here when in doubt. Read on the 0–300 scale, or 0–150 scale with MF = 2.',
      },
    ],
  },
  {
    id: 'wattmeter',
    name: 'Wattmeter (UPF vs LPF)',
    tagline: 'Reads V × I × cos φ — real power, with the phase angle built in.',
    benchRules: [
      'M–L is the current coil: wire it in series with the load.',
      'C–V is the pressure coil: wire it across the supply.',
      'Short M to C — both coils then sit at the same potential.',
      'Reverse kick at switch-ON? Reverse the CURRENT coil (M↔L), never the pressure coil.',
      'UPF for loads near unity PF; LPF for no-load / OC tests (PF ≈ 0.2).',
    ],
    labTrap: {
      title: 'No-load tests need LPF',
      detail:
        'On open-circuit and no-load tests the current lags voltage by 80–90°, so cos φ is tiny. A UPF wattmeter barely deflects and its error swamps the reading. An LPF wattmeter is compensated for low PF, so iron-loss watts read true. Also: M–C shorted keeps the pressure coil at current-coil potential — without it, electrostatic torque between the coils adds a phantom error.',
    },
    terminals: [
      {
        id: 'M',
        winding: 'Current coil — mains side',
        note: 'Supply side of the current coil. Short M to C before energizing.',
      },
      {
        id: 'L',
        winding: 'Current coil — load side',
        note: 'Carries full load current to the machine. Swap M↔L if the needle kicks backward.',
      },
      {
        id: 'C',
        winding: 'Pressure coil — common',
        note: 'Common point of the voltage circuit. Short to M so both coils share a potential.',
      },
      {
        id: 'V',
        winding: 'Pressure coil — range',
        note: 'Goes to the other supply line through the voltage range selector. Sets the V-scale.',
      },
    ],
  },
  {
    id: 'tachometer',
    name: 'Tachometer',
    tagline: 'Speed is a measurement, not a guess — take it off the shaft properly.',
    benchRules: [
      'Contact type: rubber tip pressed on the shaft centre, kept perfectly axial.',
      'Non-contact (photo) type: reflective tape on the shaft, aim from a few cm away.',
      'Read only after the speed settles — not while the machine is still swinging.',
      'Hold firm but gentle; side pressure makes the tip slip and read low.',
    ],
    labTrap: {
      title: 'Sleeves vs spinning shafts',
      detail:
        'A tilted contact tip slips, reads low, and wears out. Worse, side load on a rotating shaft can grab cloth or hair. Stand square to the machine, tip on the centre-punch mark, elbow braced, sleeves rolled.',
    },
    terminals: [],
  },
  {
    id: 'rheostat',
    name: 'Rheostat',
    tagline: 'A variable resistor with TWO nameplate ratings — ohms and amps.',
    benchRules: [
      'Check both ratings: total resistance AND max current (wire thickness).',
      'Series hookup (one fixed end + slider): current control, e.g. motor field rheostat.',
      'Potential-divider hookup (all 3 terminals): variable voltage output.',
      'Field rheostats are high-Ω low-A; armature rheostats are low-Ω high-A.',
      'Set the starting position the experiment demands before energizing.',
    ],
    labTrap: {
      title: 'Wrong rheostat = heater',
      detail:
        'Put a thin-wire field rheostat in an armature circuit and armature amps turn it into a room heater, then an open circuit. The ohms may match your calculation; the current rating is what saves the wire. Read the full nameplate before lifting it off the rack.',
    },
    terminals: [
      {
        id: 'A',
        winding: 'Fixed end 1',
        note: 'One end of the resistive element. Series hookup uses A (or B) plus the slider.',
      },
      {
        id: 'B',
        winding: 'Fixed end 2',
        note: 'Other fixed end. A–B always shows the full nameplate resistance.',
      },
      {
        id: 'C (slider)',
        winding: 'Wiper',
        note: 'Moving contact. A–C or B–C gives the variable portion; all three make a potential divider.',
      },
    ],
  },
  {
    id: 'variac',
    name: 'Variac (Autotransformer)',
    tagline: 'Smooth 0–270V from the 230V mains — if you respect the zero.',
    benchRules: [
      'Knob at ZERO before the MCB goes ON. No exceptions.',
      'Raise the voltage slowly while watching the ammeter needle.',
      'Back to ZERO before switching OFF at the end of the experiment.',
      'It is an autotransformer: output is NOT isolated from the mains.',
      'Three-phase variacs: all three brushes move together on one shaft.',
    ],
    labTrap: {
      title: 'The zero-check habit',
      detail:
        'Energizing with the knob at 50% slams the machine with sudden over-voltage and inrush current — pegged needles, blown fuses, a transformer core driven into saturation on an OC test. Two seconds of zero-check before every MCB-ON saves the panel and the experiment.',
    },
    terminals: [],
  },
  {
    id: 'starters',
    name: 'Starters (3-Point, 4-Point, Star-Delta)',
    tagline: 'At start, back-EMF is zero — the starter eats the current instead of the armature.',
    benchRules: [
      '3-point terminals: L (line), F (field), A (armature) — for DC shunt motors.',
      'NVC (no-volt coil) holds the handle ON; supply fail or field open springs it back to OFF.',
      '4-point: NVC wired straight across the supply — used when the field is weakened for speed.',
      'Star-delta: a 3-phase IM starts in star (1/3 starting current), runs in delta.',
      'Why starters at all: Ia = V/Ra at start — with Ra under an ohm, that is hundreds of amps.',
    ],
    labTrap: {
      title: 'Swap F and A, burn the armature',
      detail:
        'Interchange F and A on a 3-point starter and the starting resistance lands in the FIELD circuit while the armature gets full voltage at standstill. Trace L–F–A against the panel diagram before the MCB goes ON — not after the smell.',
    },
    terminals: [
      {
        id: 'L',
        winding: 'Line',
        note: 'Supply input to the starter. The handle moves from OFF toward ON through the starting studs.',
      },
      {
        id: 'F',
        winding: 'Shunt field',
        note: 'Feeds the field winding via the NVC, so a field failure drops the handle back to OFF.',
      },
      {
        id: 'A',
        winding: 'Armature',
        note: 'Feeds the armature through the starting resistance, which cuts out stud by stud as speed builds.',
      },
    ],
  },
]
