import type { MachineGroup } from './types'

/**
 * The 4 machine groups of spec_phase1 §4.
 * Terminals match the lab panel markings; tapping one explains the winding
 * and the bench hookup. Each machine carries its critical lab trap.
 */
export const MACHINE_GROUPS_DATA: MachineGroup[] = [
  {
    id: 'dc-machines',
    title: 'DC Machines',
    machines: [
      {
        id: 'dc-shunt-motor',
        name: 'DC Shunt Motor',
        terminals: [
          {
            id: 'A1',
            winding: 'Armature (+)',
            note: 'Armature supply in. Goes through the starter (A terminal) — never straight to the MCB.',
          },
          {
            id: 'A2',
            winding: 'Armature (−)',
            note: 'Armature return. A1–A2 is a low-resistance path, a few ohms at most.',
          },
          {
            id: 'F1',
            winding: 'Shunt field (+)',
            note: 'Field winding in, via the field rheostat. Thin wire, hundreds of ohms.',
          },
          {
            id: 'F2',
            winding: 'Shunt field (−)',
            note: 'Field return. F1–F2 straight across the supply gives maximum flux.',
          },
        ],
        labTrap: {
          title: 'Never open the field while running',
          detail:
            'Speed is inversely proportional to flux. Open the field circuit mid-run and only residual flux remains — the motor races toward mechanical destruction in seconds. Field rheostat stays in circuit and connections tight before every start. Start with the rheostat at MINIMUM resistance: maximum flux gives maximum starting torque at the lowest starting speed.',
        },
      },
      {
        id: 'dc-series-motor',
        name: 'DC Series Motor',
        terminals: [
          {
            id: 'A1',
            winding: 'Armature (+)',
            note: 'Armature in. The same load current flows through armature and series field.',
          },
          {
            id: 'A2',
            winding: 'Armature (−)',
            note: 'Armature return, wired in series with the Y1–Y2 field.',
          },
          {
            id: 'Y1',
            winding: 'Series field (+)',
            note: 'Few turns of thick wire — it carries the full load current. Resistance is a fraction of an ohm.',
          },
          {
            id: 'Y2',
            winding: 'Series field (−)',
            note: 'Series field return. The field sits in series with the armature, across the supply.',
          },
        ],
        labTrap: {
          title: 'Never start on no-load',
          detail:
            'In a series motor the load current IS the field current. At no-load the current collapses, flux collapses with it, and speed climbs without limit — the classic runaway. Always couple a load (brake, belt, or generator) before the MCB goes ON.',
        },
      },
      {
        id: 'dc-shunt-generator',
        name: 'DC Shunt Generator',
        terminals: [
          {
            id: 'A1',
            winding: 'Armature (+)',
            note: 'Generated EMF appears here. Feeds both the load and its own shunt field.',
          },
          {
            id: 'A2',
            winding: 'Armature (−)',
            note: 'Armature return. For the OCC test this pair hangs on the voltmeter.',
          },
          {
            id: 'F1',
            winding: 'Shunt field (+)',
            note: 'Field in, through the field rheostat that sets the excitation for the OCC.',
          },
          {
            id: 'F2',
            winding: 'Shunt field (−)',
            note: 'Field return. Field connection must AID the residual flux, or voltage never builds.',
          },
        ],
        labTrap: {
          title: 'Generator refuses to build voltage?',
          detail:
            'Walk the checklist before blaming the machine: residual magnetism present, field rheostat below the CRITICAL resistance, field connection aiding (not opposing) residual flux, and speed above the critical speed. Flash the field with a battery only as a last resort.',
        },
      },
    ],
  },
  {
    id: 'transformer-1ph',
    title: '1-Phase Transformer',
    machines: [
      {
        id: 'transformer-1ph',
        name: 'Single-Phase Transformer',
        terminals: [
          {
            id: 'a1',
            winding: 'LV winding',
            note: 'Low-voltage side: thick wire, a few ohms. OC test is energized from here at rated LV volts.',
          },
          {
            id: 'a2',
            winding: 'LV winding',
            note: 'LV return. Polarity mark against A1 matters for parallel operation.',
          },
          {
            id: 'A1',
            winding: 'HV winding',
            note: 'High-voltage side: thin wire, many turns, hundreds of ohms. SC test is energized from here at reduced voltage.',
          },
          {
            id: 'A2',
            winding: 'HV winding',
            note: 'HV return. Never energize the LV side expecting LV volts on the HV side — check the ratio first.',
          },
        ],
        labTrap: {
          title: 'OC on LV, SC on HV — not the reverse',
          detail:
            'Identify windings by resistance first: HV reads high (thin, many turns), LV near-zero. The OC test feeds rated voltage on the LV side so instruments stay safe. The SC test feeds reduced voltage on the HV side so only rated current flows. Swap the sides and the SC test tries to pull enormous current from the LV winding.',
        },
      },
    ],
  },
  {
    id: 'induction-machines',
    title: 'Induction Machines',
    machines: [
      {
        id: 'im-squirrel-cage',
        name: '3-Phase Squirrel Cage IM',
        terminals: [
          {
            id: 'U1–U2',
            winding: 'Phase U',
            note: 'One stator phase. Six terminals on the board let you link star or delta.',
          },
          {
            id: 'V1–V2',
            winding: 'Phase V',
            note: 'Second stator phase. Links on the board decide Y or Δ — check the nameplate.',
          },
          {
            id: 'W1–W2',
            winding: 'Phase W',
            note: 'Third stator phase. The rotor itself has NO terminals — that is the point of a cage.',
          },
        ],
        labTrap: {
          title: 'Star/delta must match the supply',
          detail:
            'Nameplate Δ 230V / Y 400V means: on the lab 400V three-phase supply the links MUST be star, so each winding sees 230V. Link delta by habit and every winding eats 400V — the stator overheats in minutes.',
        },
      },
      {
        id: 'im-slip-ring',
        name: '3-Phase Slip Ring IM',
        terminals: [
          {
            id: 'U–V–W',
            winding: 'Stator',
            note: 'Stator supply terminals, star or delta per nameplate — same as the cage motor.',
          },
          {
            id: 'R–Y–B',
            winding: 'Rotor (via slip rings)',
            note: 'Wound rotor brought out through brushes. External rotor resistance connects here for starting and speed control.',
          },
        ],
        labTrap: {
          title: 'Start with full rotor resistance',
          detail:
            'The whole point of the slip rings is resistance in the rotor circuit at start: it limits starting current and RAISES starting torque. Start with rings shorted and you get cage-motor inrush with none of the benefit. Cut the resistance out in steps and short the rings only at full speed.',
        },
      },
      {
        id: 'im-single-phase',
        name: '1-Phase Induction Motor',
        terminals: [
          {
            id: 'U1–U2',
            winding: 'Main (running) winding',
            note: 'Low resistance, stays in circuit. Alone it only pulsates — no starting torque.',
          },
          {
            id: 'Z1–Z2',
            winding: 'Auxiliary (starting) winding',
            note: 'Higher resistance, in series with the capacitor and centrifugal switch. Provides the phase shift that starts rotation.',
          },
        ],
        labTrap: {
          title: 'Hums but will not turn?',
          detail:
            'A 1-phase IM that buzzes in place has lost its starting phase: open capacitor, stuck centrifugal switch, or a burnt auxiliary winding. Switch OFF immediately — stalled, the main winding draws locked-rotor current and cooks. Never try to "help" it by hand with the supply on.',
        },
      },
    ],
  },
  {
    id: 'synchronous-machines',
    title: 'Synchronous Machines',
    machines: [
      {
        id: 'alternator-3ph',
        name: '3-Phase Alternator',
        terminals: [
          {
            id: 'R–Y–B',
            winding: 'Armature (stator)',
            note: 'Three-phase output terminals. Generated EMF depends on speed AND field current — both are set on the bench.',
          },
          {
            id: 'F1',
            winding: 'DC field (+)',
            note: 'Rotor field in, fed from a DC source through a field rheostat and slip rings.',
          },
          {
            id: 'F2',
            winding: 'DC field (−)',
            note: 'Field return. DC ONLY — the excitation circuit never sees AC.',
          },
        ],
        labTrap: {
          title: 'DC field, DC only',
          detail:
            'Feed AC into F1–F2 and the rotating field winding and its exciter circuit are damaged. And keep the prime mover at rated synchronous speed: generated EMF is proportional to speed times flux, so overspeed over-voltages the armature before you touch the rheostat.',
        },
      },
      {
        id: 'synchronous-motor-3ph',
        name: '3-Phase Synchronous Motor',
        terminals: [
          {
            id: 'U–V–W',
            winding: 'Armature (stator)',
            note: 'Three-phase supply input. On these bars it starts as an induction motor on its damper winding.',
          },
          {
            id: 'F1',
            winding: 'DC field (+)',
            note: 'Excitation applied only AFTER the rotor pulls near synchronous speed.',
          },
          {
            id: 'F2',
            winding: 'DC field (−)',
            note: 'Field return. Field current sets the power factor — that is what the V-curves show.',
          },
        ],
        labTrap: {
          title: 'Not self-starting on 3-phase alone',
          detail:
            'At standstill the rotating field sweeps past the rotor poles too fast to lock in — the motor just vibrates. It starts on damper bars like an induction motor, and DC excitation is switched in near synchronous speed to pull it into step. Energize the field at standstill and it hunts, oscillates, and trips.',
        },
      },
    ],
  },
]
