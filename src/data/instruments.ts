import type { Instrument } from './types'

/**
 * The 7 bench instruments — full module content.
 * Callout badge letters must match the schematic SVGs in
 * src/components/svg/instruments/. Copy is terse, B.Tech level.
 */
export const INSTRUMENTS: Instrument[] = [
  {
    id: 'ammeter',
    name: 'Ammeter',
    sub: 'MC & MI',
    demoId: 'ammeter',
    demoCaptions: ['Lead on the 5A pin — the 0–5 scale reads direct: 3.2 A.', 'Same pointer on the 10A pin — scale reads half: 3.2 × (10 ÷ 5) = 6.4 A.'],
    photo: {
      srcs: ['/images/instruments/ammeter.jpg', '/images/instruments/ammeter.png', '/images/instruments/ammeter.webp'],
      markers: [{ badge: 'A', x: 22, y: 60 }, { badge: 'B', x: 63, y: 74 }, { badge: 'C', x: 69, y: 31 }, { badge: 'D', x: 54, y: 51 }],
    },
    demoTitle: 'DUAL-RANGE MULTIPLYING FACTOR',
    callouts: [
      {
        badge: 'A',
        title: 'COM',
        detail: 'Common terminal. Negative / load side on MC movements — observe DC polarity.',
      },
      {
        badge: 'B',
        title: '5A / 10A Pins',
        detail: 'Dual shunt ranges. Higher range → lower Rsh in parallel with the movement.',
      },
      {
        badge: 'C',
        title: 'Scale & Pointer',
        detail: 'MC: linear scale — θ tracks I directly. MI: cramped near zero — square law (I²).',
      },
      {
        badge: 'D',
        title: 'Dial Symbol',
        detail: 'Movement ID at a glance: — (MC) reads DC average; ~ (MI) reads AC/DC RMS.',
      },
    ],
    flashcards: [
      {
        q: 'Why is an ammeter wired in series?',
        a: 'Series connection carries the exact load current. Ra ≈ 0 keeps the insertion drop negligible.',
        formula: 'Ra ≈ 0 Ω',
      },
      {
        q: 'MC meter connected on AC — what happens?',
        a: 'Average torque over a cycle is zero: the pointer vibrates about 0 and the coil overheats. MC is DC-only.',
      },
      {
        q: 'Lead on the 10A pin, scale marked 0–5 A. Reading?',
        a: 'The scale reads half the true value. Multiply the pointer reading by the multiplying factor.',
        formula: 'MF = 10/5 = 2',
      },
      {
        q: 'Pointer kicks backwards on DC.',
        a: 'Reversed polarity. Swap COM and the range lead — do not rewire the branch.',
        trap: true,
      },
    ],
  },
  {
    id: 'voltmeter',
    name: 'Voltmeter',
    sub: 'MC & MI',
    demoId: 'voltmeter',
    demoCaptions: ['230 V on the 150V pin — the needle slams past full scale.', 'Same supply on the 300V pin — settles clean at 230 V.'],
    photo: {
      srcs: ['/images/instruments/voltmeter.jpg', '/images/instruments/voltmeter.png', '/images/instruments/voltmeter.webp'],
      markers: [{ badge: 'A', x: 39, y: 79 }, { badge: 'B', x: 76, y: 61 }, { badge: 'C', x: 61, y: 15 }, { badge: 'D', x: 43, y: 56 }],
    },
    demoTitle: 'RANGE SELECTION',
    callouts: [
      {
        badge: 'A',
        title: 'COM',
        detail: 'Common terminal. Negative side for MC movements on DC.',
      },
      {
        badge: 'B',
        title: '150V / 300V Pins',
        detail: 'Range taps. Higher range → larger series multiplier Rse.',
      },
      {
        badge: 'C',
        title: 'Scale & Pointer',
        detail: 'MC: linear in V. MI: square-law crowding near zero.',
      },
      {
        badge: 'D',
        title: 'Zero-Adjust Screw',
        detail: 'Mechanical zero set. Confirm the pointer sits at 0 before connecting.',
      },
    ],
    flashcards: [
      {
        q: 'Why is voltmeter resistance kept very high?',
        a: 'The meter parallels the circuit and forms a divider. High Rv draws ~0 current and prevents loading error.',
        formula: 'Rv → ∞ (ideal)',
      },
      {
        q: 'Voltmeter accidentally in series with a motor?',
        a: 'Its high Rv chokes the branch current — the motor stalls and the meter reads nearly full supply voltage.',
      },
      {
        q: 'Unknown voltage to measure?',
        a: 'Start on the highest range; step down until the deflection sits in the upper third of the scale.',
      },
      {
        q: '415 V three-phase line on a 300 V meter.',
        a: 'Overrange pegs the movement. Use a 600 V MI meter for line voltages.',
        trap: true,
      },
    ],
  },
  {
    id: 'wattmeter',
    name: 'Wattmeter',
    sub: 'UPF/HPF & LPF',
    demoId: 'wattmeter',
    demoCaptions: ['Series link: Irange = 5 A, MF = (300×5×0.2)/150 = 2 → 40 × 2 = 80 W.', 'Parallel link: Irange = 10 A, MF = 4 → same needle at 40 reads 160 W.'],
    photo: {
      srcs: ['/images/instruments/wattmeter.svg', '/images/instruments/wattmeter.jpg', '/images/instruments/wattmeter.png', '/images/instruments/wattmeter.webp'],
      markers: [{ badge: 'A', x: 47, y: 14 }, { badge: 'B', x: 74, y: 14 }, { badge: 'C', x: 65, y: 14 }, { badge: 'D', x: 27, y: 14 }, { badge: 'E', x: 33, y: 70 }],
    },
    demoTitle: 'MF & CC RANGE LINKS',
    callouts: [
      {
        badge: 'A',
        title: 'M & L — Current Coil',
        detail: 'Thick-wire CC, wired in series with the load; carries full load current.',
      },
      {
        badge: 'B',
        title: 'C & V — Pressure Coil',
        detail: 'Thin-wire PC across the supply; 150/300/600 V taps on the selector.',
      },
      {
        badge: 'C',
        title: 'M–C Shorting Link',
        detail: 'Ties the PC to CC potential — removes electrostatic torque error between the coils.',
      },
      {
        badge: 'D',
        title: 'CC Range Links',
        detail: 'Coil sections in series = 5 A, in parallel = 10 A. Sets Irange for the MF.',
      },
      {
        badge: 'E',
        title: 'Nameplate PF Rating',
        detail: 'UPF/HPF: cos φ = 1.0. LPF: cos φ = 0.2 — built for OC / no-load tests.',
      },
    ],
    flashcards: [
      {
        q: 'LPF vs UPF — which test uses which?',
        a: 'LPF for OC / no-load tests (cos φ ≈ 0.2). UPF for load, SC and blocked-rotor tests (cos φ near 1).',
      },
      {
        q: 'Why does a UPF wattmeter fail on an OC test?',
        a: 'No-load current lags V by ~85°. Deflection follows cos φ: it collapses to a fraction of FSD and error dominates the reading.',
      },
      {
        q: 'MF from the nameplate?',
        a: 'Compute the multiplying factor from the selected ranges; reading = pointer × MF.',
        formula: 'MF = (Vrange × Irange × cos φmeter) / FSD',
      },
      {
        q: 'Why short M–C and not L–C?',
        a: 'M–C puts the PC at CC supply-side potential: the PC sees true load voltage and the coils share a potential. L–C adds the CC drop into the measurement.',
      },
      {
        q: 'Backwards deflection.',
        a: 'Swap M–L (or C–V), never both. In the 2-wattmeter method with cos φ < 0.5 that meter reads negative — record it as such.',
        trap: true,
      },
    ],
  },
  {
    id: 'tachometer',
    name: 'Tachometer',
    sub: 'Contact & Optical',
    demoId: 'tachometer',
    demoCaptions: ['Tip off-axis — it slips, the reading is erratic.', 'Seated coaxially in the centre dimple — locked at 1500 RPM.'],
    photo: {
      srcs: ['/images/instruments/tachometer.jpg', '/images/instruments/tachometer.png', '/images/instruments/tachometer.webp'],
      markers: [{ badge: 'A', x: 36, y: 23 }, { badge: 'B', x: 72, y: 29 }, { badge: 'C', x: 72, y: 47 }],
    },
    demoTitle: 'COAXIAL CONTACT PICKUP',
    callouts: [
      {
        badge: 'A',
        title: 'Rubber Cone Tip',
        detail: 'Contact pickup. Seats into the shaft-centre dimple; must stay coaxial with the shaft.',
      },
      {
        badge: 'B',
        title: 'Optical IR/Laser Sensor',
        detail: 'Non-contact pickup. Counts reflective-tape marks per revolution from a few cm away.',
      },
      {
        badge: 'C',
        title: 'Display / Hold Button',
        detail: 'Digital readout in RPM. HOLD freezes the last stable value.',
      },
    ],
    flashcards: [
      {
        q: 'Why is optical preferred on small motors?',
        a: 'A contact tip applies frictional braking torque — a measurable speed drop on small machines. Optical pickup adds zero load.',
      },
      {
        q: 'Off-axis or rusty shaft under the cone tip.',
        a: 'The tip slips and kicks back. Clean the shaft, seat the tip in the centre dimple, stay coaxial.',
        trap: true,
      },
    ],
  },
  {
    id: 'rheostat',
    name: 'Rheostat',
    sub: 'Tubular Wire-Wound',
    demoId: 'rheostat',
    demoCaptions: ['2-wire series (A+C): the output can never reach 0 V.', '3-wire divider (A–B supply, A–C out): sweeps 0 → Vsupply — required for OCC.'],
    photo: {
      srcs: ['/images/instruments/rheostat.jpg', '/images/instruments/rheostat.png', '/images/instruments/rheostat.webp'],
      markers: [{ badge: 'A', x: 5, y: 53 }, { badge: 'B', x: 95, y: 53 }, { badge: 'C', x: 47, y: 30 }, { badge: 'D', x: 92, y: 79 }],
    },
    demoTitle: 'SERIES vs POTENTIAL DIVIDER',
    callouts: [
      {
        badge: 'A',
        title: 'Fixed End — A',
        detail: 'Element end. Divider hookup ties A–B across the supply; series hookup uses one end + wiper.',
      },
      {
        badge: 'B',
        title: 'Fixed End — B',
        detail: 'Element end. A–B measures the full nameplate Rmax.',
      },
      {
        badge: 'C',
        title: 'Variable Wiper — C',
        detail: 'Sliding contact on the top bar. A–C (or B–C) is the variable arm.',
      },
      {
        badge: 'D',
        title: 'Rating Plate',
        detail: 'Ω and A limits. The current rating holds for any engaged length of the element.',
      },
    ],
    flashcards: [
      {
        q: 'Why a potential divider for the OCC test?',
        a: 'Field voltage must sweep from 0 upward. A 2-terminal series rheostat cannot reach 0 V; the 3-terminal divider sweeps 0 → Vsupply.',
      },
      {
        q: 'DC shunt motor start — field rheostat position?',
        a: 'Minimum resistance → maximum field flux → maximum starting torque at minimum starting speed.',
        formula: "T = k·φ·Ia ; N = k'/φ",
      },
      {
        q: 'Small engaged length — safe to exceed the current rating?',
        a: 'No. I²R heating limits every turn of the element regardless of wiper position. Exceeding the ampere rating burns the wire.',
        trap: true,
      },
    ],
  },
  {
    id: 'variac',
    name: 'Variac',
    sub: 'Autotransformer — variable AC supply',
    demoId: 'variac',
    demoCaptions: ['Rotate slowly while watching the ammeter & voltmeter.', 'Output follows the knob — readings can jump suddenly.'],
    photo: {
      srcs: ['/images/instruments/variac.jpg', '/images/instruments/variac.png', '/images/instruments/variac.webp'],
      markers: [{ badge: 'A', x: 18, y: 87 }, { badge: 'B', x: 85, y: 87 }, { badge: 'C', x: 40, y: 32 }],
    },
    demoTitle: 'SOFT VOLTAGE RAMP',
    callouts: [
      {
        badge: 'A',
        title: 'Input Terminals',
        detail: '230 V, 50 Hz mains in. The common terminal is shared with the output.',
      },
      {
        badge: 'B',
        title: 'Variable Output',
        detail: 'Carbon-brush tap on the exposed track; 0 → ~270 V continuous.',
      },
      {
        badge: 'C',
        title: 'Rotary Knob & Dial',
        detail: 'Drives the brush over the winding. The dial is indicative — always meter the output.',
      },
    ],
    flashcards: [
      {
        q: 'Why must the variac be at 0 V before the MCB goes ON?',
        a: 'Energizing at a random tap applies sudden voltage and inrush — pegged meters, blown fuses, a saturated core on OC tests.',
      },
      {
        q: 'Is the variac output isolated from the mains?',
        a: 'No galvanic isolation — input and output share the common winding. Treat the output as live mains at every knob position.',
        trap: true,
      },
    ],
  },
  {
    id: 'starters',
    name: 'Starters',
    sub: 'DC 3-Pt/4-Pt · AC Star-Delta',
    demoId: 'starter-dc',
    demoCaptions: ['Handle sweeps 1 → RUN: Eb builds, Ia stays capped.', 'At RUN the NVC latches — supply fail drops the handle to OFF.'],
    demoTitle: 'DC 3-POINT START SEQUENCE',
    callouts: [],
    variants: [
      {
        id: 'dc',
        label: 'DC 3-Pt / 4-Pt',
        photo: {
        srcs: ['/images/instruments/starters-dc.svg', '/images/instruments/starters-dc.jpg', '/images/instruments/starters-dc.png', '/images/instruments/starters-dc.webp'],
        markers: [{ badge: 'A', x: 72, y: 83 }, { badge: 'B', x: 55, y: 42 }, { badge: 'C', x: 76, y: 45 }, { badge: 'D', x: 29, y: 70 }, { badge: 'E', x: 76, y: 74 }],
    },
        callouts: [
          {
            badge: 'A',
            title: 'L–F–A Terminals',
            detail: 'Line, Field, Armature. Swapping F and A puts the starting resistance in the field circuit — trace against the panel diagram first.',
          },
          {
            badge: 'B',
            title: 'Resistance Studs',
            detail: 'Graded starting resistance, cut out step by step as Eb builds.',
          },
          {
            badge: 'C',
            title: 'No-Volt Coil (NVC)',
            detail: 'Holds the handle at RUN. Supply failure or field open → handle springs back to OFF.',
          },
          {
            badge: 'D',
            title: 'Overload Release (OLR)',
            detail: 'Series trip coil. Overcurrent pulls in the armature and shorts the NVC, releasing the handle.',
          },
          {
            badge: 'E',
            title: '4-Point NVC Branch',
            detail: '4-point: NVC wired straight across the supply, independent of If — required for field-weakening speed control.',
          },
        ],
      },
      {
        id: 'ac',
        label: 'AC Star-Delta',
        photo: {
        srcs: ['/images/instruments/starters-ac.jpg', '/images/instruments/starters-ac.png', '/images/instruments/starters-ac.webp'],
        markers: [{ badge: 'A', x: 8, y: 21 }, { badge: 'B', x: 54, y: 44 }, { badge: 'C', x: 94, y: 19 }],
    },
        callouts: [
          {
            badge: 'A',
            title: 'START — Star',
            detail: 'Windings in Y: Vph = VL/√3 → starting current ≈ 1/3 of DOL.',
            },
          {
            badge: 'B',
            title: 'RUN — Delta',
            detail: 'Windings in Δ: full line voltage per phase, full torque.',
          },
          {
            badge: 'C',
            title: '6-Terminal Stator Block',
            detail: 'U1-U2, V1-V2, W1-W2 brought out for the Y/Δ changeover.',
          },
        ],
      },
    ],
    flashcards: [
      {
        q: 'Why is a starter needed at all?',
        a: 'At standstill Eb = 0, so armature current is limited only by Ra (< 1 Ω). The starter inserts resistance until Eb builds.',
        formula: 'Ia = (V − Eb)/Ra',
      },
      {
        q: '4-Point vs 3-Point starter?',
        a: '3-Pt: NVC in series with the field — field weakening drops the holding force and trips the handle. 4-Pt: NVC across the supply, independent of If — suits flux speed control.',
      },
      {
        q: 'Why does star-delta cut starting current to 1/3?',
        a: 'In star, Vph = VL/√3 so phase current falls by 1/√3; the line current drawn from the supply falls by another 1/√3 — net 1/3 of DOL.',
        formula: 'Istart = (1/3)·IDOL',
      },
      {
        q: 'Yanking the handle back to OFF, or parking it mid-studs.',
        a: 'Interrupting armature current at the studs arcs the contacts — kill the main MCB instead. Holding halfway cooks the short-time-rated resistors.',
        trap: true,
      },
    ],
  },
]
