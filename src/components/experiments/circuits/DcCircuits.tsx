import { MeterBadge } from '../MeterBadge'
import type { CircuitProps } from './shared'
import {
  Junction, Lab, DpstSwitch, FuseBox, StarterBlock, Armature,
  ShaftCouple, FieldCoil, FieldCoilV, RheostatBox, BrakeSet, LoadBank,
} from './symbols'

const T = 'w-full text-neutral-200'

/** DC-1A: OCC of self-excited DC shunt generator (lab-manual topology:
 *  supply line ends at the starter; gen bus feeds field branch ∥ V leg). */
export function OccCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 466 240" className={T} role="img" aria-label="OCC circuit">
      <Lab x={16} y={30} t="220V DC" anchor="start" size={9} />
      <line x1="24" y1="44" x2="160" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="208" x2="452" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <DpstSwitch x={56} y1={44} y2={208} id="S1" />
      <FuseBox x={100} y={44} label="F" />
      <FuseBox x={100} y={208} label="NL" />

      {/* 3-point starter */}
      <StarterBlock x={130} y={96} />
      <line x1="144" y1="44" x2="144" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={144} y={44} />
      <line x1="204" y1="130" x2="204" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="204" y1="124" x2="238" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="174" y1="130" x2="174" y2="186" stroke="currentColor" strokeWidth="1.5" />
      <line x1="174" y1="186" x2="214" y2="186" stroke="currentColor" strokeWidth="1.5" />
      <RheostatBox x={214} y={178} label="MOTOR FIELD Rh" labelX={175} labelY={200} />
      <line x1="256" y1="186" x2="262" y2="186" stroke="currentColor" strokeWidth="1.5" />
      <FieldCoil x={262} y={186} label="E1–E2" />
      <line x1="292" y1="186" x2="292" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={292} y={208} />

      {/* prime mover → coupling → generator */}
      <Armature cx={262} cy={124} letter="M" />
      <line x1="262" y1="157" x2="262" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={262} y={208} />
      <ShaftCouple x1={286} x2={306} y={124} />
      <Armature cx={330} cy={124} letter="G" />
      <line x1="330" y1="157" x2="330" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={330} y={208} />

      {/* generator top wire: clean bus from G A1 to the far-right V leg */}
      <line x1="330" y1="100" x2="330" y2="62" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={330} y={62} />
      <line x1="330" y1="62" x2="452" y2="62" stroke="currentColor" strokeWidth="1.5" />

      {/* field branch: taps the bus → Rh → E1–E2 → A1 (If) → S2 → bottom rail */}
      <Junction x={346} y={62} />
      <line x1="346" y1="62" x2="346" y2="75" stroke="currentColor" strokeWidth="1.5" />
      <line x1="346" y1="75" x2="354" y2="75" stroke="currentColor" strokeWidth="1.5" />
      <RheostatBox x={354} y={72} label="GEN FIELD Rh" labelX={387} labelY={116} />
      <FieldCoil x={396} y={75} label="E1–E2" />
      <line x1="426" y1="75" x2="430" y2="75" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={430} y={75} />
      <line x1="430" y1="75" x2="430" y2="149" stroke="currentColor" strokeWidth="1.5" />
      <line x1="430" y1="171" x2="430" y2="196" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={430} y={196} />
      <line x1="430" y1="196" x2="439" y2="187" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={430} y={208} />
      <Lab x={416} y={204} t="S2" size={8} anchor="end" />

      {/* V1 (Eo) leg at the far right, across the generator */}
      <Junction x={452} y={62} />
      <line x1="452" y1="62" x2="452" y2="169" stroke="currentColor" strokeWidth="1.5" />
      <line x1="452" y1="191" x2="452" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={452} y={208} />

      <MeterBadge at={[430, 160]} id="A1" label="If" active={activeMeter === 'A1'} onMeter={onMeter} labelSide="left" />
      <MeterBadge at={[452, 180]} id="V1" label="Eo" active={activeMeter === 'V1'} onMeter={onMeter} labelSide="left" />
    </svg>
  )
}

/** DC-1B: Load test on DC shunt generator (M–G set + resistive load bank). */
export function DcLoadCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 500 240" className={T} role="img" aria-label="DC load test circuit">
      <Lab x={16} y={30} t="220V DC" anchor="start" size={9} />
      <line x1="24" y1="44" x2="494" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="208" x2="494" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <DpstSwitch x={56} y1={44} y2={208} id="S1" />
      <FuseBox x={100} y={44} label="F" />
      <FuseBox x={100} y={208} label="NL" />

      {/* 3-point starter → motor (prime mover) */}
      <StarterBlock x={130} y={96} />
      <line x1="144" y1="44" x2="144" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={144} y={44} />
      <line x1="204" y1="130" x2="204" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="204" y1="124" x2="238" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="174" y1="130" x2="174" y2="186" stroke="currentColor" strokeWidth="1.5" />
      <line x1="174" y1="186" x2="214" y2="186" stroke="currentColor" strokeWidth="1.5" />
      <RheostatBox x={214} y={178} label="MOTOR FIELD Rh" labelX={175} labelY={200} />
      <line x1="256" y1="186" x2="262" y2="186" stroke="currentColor" strokeWidth="1.5" />
      <FieldCoil x={262} y={186} label="E1–E2" />
      <line x1="292" y1="186" x2="292" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={292} y={208} />

      <Armature cx={262} cy={124} letter="M" />
      <line x1="262" y1="157" x2="262" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={262} y={208} />
      <ShaftCouple x1={286} x2={306} y={124} />
      <Armature cx={330} cy={124} letter="G" />
      <line x1="330" y1="157" x2="330" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={330} y={208} />

      {/* generator output bus */}
      <line x1="330" y1="100" x2="330" y2="62" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={330} y={62} />
      <line x1="330" y1="62" x2="438" y2="62" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={438} y={62} />

      {/* V1 (Vt) across the bus, branch left of G */}
      <line x1="304" y1="62" x2="330" y2="62" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={304} y={62} />
      <line x1="304" y1="62" x2="304" y2="179" stroke="currentColor" strokeWidth="1.5" />
      <line x1="304" y1="201" x2="304" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={304} y={208} />

      {/* generator field shunt: taps the bus below the riser, returns via A1 (If) */}
      <Junction x={330} y={88} />
      <line x1="330" y1="88" x2="340" y2="88" stroke="currentColor" strokeWidth="1.5" />
      <RheostatBox x={340} y={80} label="GEN FIELD Rh" labelX={384} labelY={112} />
      <line x1="382" y1="88" x2="386" y2="88" stroke="currentColor" strokeWidth="1.5" />
      <FieldCoil x={386} y={88} label="E1–E2" />
      <line x1="416" y1="88" x2="420" y2="88" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={420} y={88} />
      <line x1="420" y1="88" x2="420" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={420} y={208} />

      {/* A2 (IL) on the drop feeding the load bank */}
      <line x1="438" y1="62" x2="438" y2="67" stroke="currentColor" strokeWidth="1.5" />
      <line x1="438" y1="89" x2="438" y2="95" stroke="currentColor" strokeWidth="1.5" />
      <LoadBank x={438} yFeed={95} yBottom={208} />

      <MeterBadge at={[420, 140]} id="A1" label="If" active={activeMeter === 'A1'} onMeter={onMeter} labelSide="left" />
      <MeterBadge at={[304, 190]} id="V1" label="Vt" active={activeMeter === 'V1'} onMeter={onMeter} labelSide="top" />
      <MeterBadge at={[438, 78]} id="A2" label="IL" active={activeMeter === 'A2'} onMeter={onMeter} labelSide="left" />
    </svg>
  )
}

/** DC-2A: Swinburne's no-load test. */
export function SwinburneCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 440 240" className={T} role="img" aria-label="Swinburne test circuit">
      <Lab x={16} y={30} t="220V DC" anchor="start" size={9} />
      <line x1="24" y1="44" x2="426" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="208" x2="426" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <DpstSwitch x={56} y1={44} y2={208} id="S1" />
      <FuseBox x={100} y={44} label="F" />
      <FuseBox x={100} y={208} label="NL" />

      {/* V1 across supply */}
      <Junction x={136} y={44} />
      <line x1="136" y1="44" x2="136" y2="139" stroke="currentColor" strokeWidth="1.5" />
      <line x1="136" y1="161" x2="136" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={136} y={208} />

      <StarterBlock x={184} y={96} />
      <line x1="198" y1="44" x2="198" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={198} y={44} />
      <line x1="258" y1="130" x2="258" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="258" y1="124" x2="280" y2="124" stroke="currentColor" strokeWidth="1.5" />

      {/* field branch from F terminal, A2 (Ish) on the return leg */}
      <line x1="228" y1="130" x2="228" y2="180" stroke="currentColor" strokeWidth="1.5" />
      <line x1="228" y1="180" x2="268" y2="180" stroke="currentColor" strokeWidth="1.5" />
      <RheostatBox x={268} y={172} label="FIELD Rh" labelX={272} labelY={170} />
      <line x1="310" y1="180" x2="316" y2="180" stroke="currentColor" strokeWidth="1.5" />
      <FieldCoil x={316} y={180} label="E1–E2" />
      <line x1="346" y1="180" x2="362" y2="180" stroke="currentColor" strokeWidth="1.5" />
      <line x1="362" y1="180" x2="362" y2="183" stroke="currentColor" strokeWidth="1.5" />
      <line x1="362" y1="205" x2="362" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={362} y={208} />

      <Armature cx={304} cy={124} letter="M" />
      <line x1="304" y1="157" x2="304" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={304} y={208} />

      <MeterBadge at={[170, 44]} id="A1" label="Io" active={activeMeter === 'A1'} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[136, 150]} id="V1" label="V" active={activeMeter === 'V1'} onMeter={onMeter} labelSide="left" />
      <MeterBadge at={[362, 194]} id="A2" label="Ish" active={activeMeter === 'A2'} onMeter={onMeter} labelSide="right" />
    </svg>
  )
}

/** DC-2B: Brake test on DC shunt motor. */
export function BrakeShuntCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 440 240" className={T} role="img" aria-label="Brake test circuit (shunt motor)">
      <Lab x={16} y={30} t="220V DC" anchor="start" size={9} />
      <line x1="24" y1="44" x2="426" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="208" x2="426" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <DpstSwitch x={56} y1={44} y2={208} id="S1" />
      <FuseBox x={100} y={44} label="F" />
      <FuseBox x={100} y={208} label="NL" />

      {/* V1 across supply */}
      <Junction x={120} y={44} />
      <line x1="120" y1="44" x2="120" y2="179" stroke="currentColor" strokeWidth="1.5" />
      <line x1="120" y1="201" x2="120" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={120} y={208} />

      {/* split: field branch taps before starting Rh, returns left of M */}
      <Junction x={150} y={44} />
      <line x1="150" y1="44" x2="150" y2="80" stroke="currentColor" strokeWidth="1.5" />
      <line x1="150" y1="80" x2="168" y2="80" stroke="currentColor" strokeWidth="1.5" />
      <RheostatBox x={168} y={72} label="FIELD Rh" labelY={102} />
      <line x1="210" y1="80" x2="216" y2="80" stroke="currentColor" strokeWidth="1.5" />
      <FieldCoil x={216} y={80} label="E1–E2" />
      <line x1="246" y1="80" x2="252" y2="80" stroke="currentColor" strokeWidth="1.5" />
      <line x1="252" y1="80" x2="252" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={252} y={208} />

      {/* armature line: starting Rh → A2(I) → motor */}
      <RheostatBox x={164} y={36} label="START Rh" labelY={68} />
      <line x1="206" y1="44" x2="216" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="244" y1="44" x2="292" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="292" y1="44" x2="292" y2="107" stroke="currentColor" strokeWidth="1.5" />
      <Armature cx={292} cy={140} letter="M" />
      <line x1="292" y1="173" x2="292" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={292} y={208} />

      {/* brake set */}
      <ShaftCouple x1={316} x2={332} y={140} />
      <BrakeSet cx={348} cy={140} />

      <MeterBadge at={[228, 44]} id="A2" label="I" active={activeMeter === 'A2'} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[120, 190]} id="V1" label="V" active={activeMeter === 'V1'} onMeter={onMeter} labelSide="right" />
      <MeterBadge at={[252, 140]} id="A1" label="If" active={activeMeter === 'A1'} onMeter={onMeter} labelSide="left" />
    </svg>
  )
}

/** DC-1C: Shunt field resistance by the voltmeter–ammeter (V–I) method. */
export function FieldResistanceCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 440 240" className={T} role="img" aria-label="Field resistance measurement circuit">
      <Lab x={16} y={30} t="220V DC" anchor="start" size={9} />
      <line x1="24" y1="44" x2="360" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="208" x2="360" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <DpstSwitch x={56} y1={44} y2={208} id="S1" />
      <FuseBox x={100} y={44} label="F" />
      <FuseBox x={100} y={208} label="NL" />

      {/* series rheostat → A1 (If) → split: V1 (center) ∥ field coil (right) */}
      <RheostatBox x={150} y={36} label="Rh" />
      <Junction x={300} y={44} />
      <line x1="360" y1="44" x2="360" y2="80" stroke="currentColor" strokeWidth="1.5" />
      <FieldCoilV x={360} y={80} />
      <line x1="360" y1="110" x2="360" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={360} y={208} />

      {/* V1 across the field coil, centered on its branch */}
      <line x1="300" y1="44" x2="300" y2="119" stroke="currentColor" strokeWidth="1.5" />
      <line x1="300" y1="141" x2="300" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={300} y={208} />

      <MeterBadge at={[240, 44]} id="A1" label="If" active={activeMeter === 'A1'} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[300, 130]} id="V1" label="V" active={activeMeter === 'V1'} onMeter={onMeter} labelSide="left" />
    </svg>
  )
}

/** DC-3: Brake test on DC series motor. */
export function BrakeSeriesCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 440 240" className={T} role="img" aria-label="Brake test circuit (series motor)">
      <Lab x={16} y={30} t="220V DC" anchor="start" size={9} />
      <line x1="24" y1="44" x2="426" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="208" x2="426" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <DpstSwitch x={56} y1={44} y2={208} id="S1" />
      <FuseBox x={100} y={44} label="F" />
      <FuseBox x={100} y={208} label="NL" />

      {/* series starting rheostat */}
      <RheostatBox x={128} y={36} w={56} label="START Rh (MAX)" labelY={68} />
      <Junction x={210} y={44} />

      {/* V1 across the motor branch */}
      <line x1="210" y1="44" x2="210" y2="179" stroke="currentColor" strokeWidth="1.5" />
      <line x1="210" y1="201" x2="210" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={210} y={208} />

      {/* A1(I) → series field D2–D1 → motor */}
      <line x1="254" y1="44" x2="272" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <FieldCoil x={272} y={44} label="D2–D1" labelY={66} />
      <line x1="302" y1="44" x2="330" y2="44" stroke="currentColor" strokeWidth="1.5" />
      <line x1="330" y1="44" x2="330" y2="116" stroke="currentColor" strokeWidth="1.5" />
      <Armature cx={330} cy={140} letter="M" />
      <line x1="330" y1="173" x2="330" y2="208" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={330} y={208} />

      <ShaftCouple x1={354} x2={370} y={140} />
      <BrakeSet cx={386} cy={140} />

      <MeterBadge at={[240, 44]} id="A1" label="I" active={activeMeter === 'A1'} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[210, 190]} id="V1" label="V" active={activeMeter === 'V1'} onMeter={onMeter} labelSide="left" />
    </svg>
  )
}
