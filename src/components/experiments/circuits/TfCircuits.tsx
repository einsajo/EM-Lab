import { MeterBadge } from '../MeterBadge'
import { FlowDots, TxIcon, Variac } from './shared'
import type { CircuitProps } from './shared'

/** TF-1 Part A: OC test — variac → meters → LV, HV open. */
export function TfOcCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 40 380 190" className="w-full text-neutral-300" role="img" aria-label="OC test circuit">
      <text x="24" y="120" className="fill-neutral-500 font-mono text-[9px]">240V AC</text>
      <line x1="24" y1="100" x2="64" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="140" x2="64" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <Variac x={84} y={100} />
      <line x1="100" y1="100" x2="120" y2="100" stroke="currentColor" strokeWidth="1.5" />

      {/* meter chain on top wire */}
      <line x1="64" y1="140" x2="130" y2="140" stroke="currentColor" strokeWidth="1.5" />

      {/* transformer: LV driven, HV open */}
      <TxIcon cx={290} cy={120} />
      <line x1="130" y1="140" x2="252" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="150" y1="100" x2="252" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <text x="240" y="160" className="fill-neutral-500 font-mono text-[8px]">LV</text>
      <text x="328" y="86" className="fill-neutral-500 font-mono text-[8px]">HV · OPEN</text>
      <line x1="330" y1="96" x2="330" y2="106" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />
      <line x1="330" y1="134" x2="330" y2="144" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 3" />

      <MeterBadge at={[130, 100]} id="V1" label="Vo" active={activeMeter === 'V1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[180, 100]} id="A1" label="Io" active={activeMeter === 'A1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[230, 100]} id="W1" label="Wo · LPF" active={activeMeter === 'W1'} playing={playing} onMeter={onMeter} labelSide="bottom" />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 24 100 L 252 100" dur={3.5} />
          <FlowDots path="M 64 140 L 252 140" dur={3.5} />
        </g>
      )}
    </svg>
  )
}

/** TF-1 Part B: SC test — variac → meters → HV, LV shorted. */
export function TfScCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 40 380 190" className="w-full text-neutral-300" role="img" aria-label="SC test circuit">
      <text x="24" y="120" className="fill-neutral-500 font-mono text-[9px]">240V AC</text>
      <line x1="24" y1="100" x2="64" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="140" x2="64" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <Variac x={84} y={100} />
      <line x1="100" y1="100" x2="120" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="64" y1="140" x2="130" y2="140" stroke="currentColor" strokeWidth="1.5" />

      {/* wires to HV side */}
      <line x1="130" y1="140" x2="330" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="150" y1="100" x2="330" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="330" y1="100" x2="330" y2="96" stroke="currentColor" strokeWidth="1.5" />
      <line x1="330" y1="140" x2="330" y2="144" stroke="currentColor" strokeWidth="1.5" />

      {/* transformer with LV shorted */}
      <TxIcon cx={290} cy={120} />
      <text x="330" y="86" textAnchor="end" className="fill-neutral-500 font-mono text-[8px]">HV</text>
      <text x="240" y="160" className="fill-neutral-500 font-mono text-[8px]">LV</text>
      <path d="M 252 112 L 230 112 L 230 128 L 252 128" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <text x="200" y="146" textAnchor="middle" className="fill-trap font-mono text-[8px]">SHORT</text>

      <MeterBadge at={[130, 100]} id="V2" label="Vsc" active={activeMeter === 'V2'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[180, 100]} id="A2" label="Isc" active={activeMeter === 'A2'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[230, 100]} id="W2" label="Wsc · UPF" active={activeMeter === 'W2'} playing={playing} onMeter={onMeter} labelSide="bottom" />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 24 100 L 330 100" dur={3.5} />
          <FlowDots path="M 64 140 L 330 140" dur={3.5} />
        </g>
      )}
    </svg>
  )
}

/** TF-2: Load test — primary metered, secondary metered through S2 to load. */
export function TfLoadCircuit({ activeMeter, playing, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 40 380 190" className="w-full text-neutral-300" role="img" aria-label="Transformer load test circuit">
      <text x="24" y="120" className="fill-neutral-500 font-mono text-[9px]">240V AC</text>
      <line x1="24" y1="100" x2="64" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="140" x2="64" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <Variac x={84} y={100} />
      <line x1="100" y1="100" x2="120" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="64" y1="140" x2="120" y2="140" stroke="currentColor" strokeWidth="1.5" />

      {/* primary side meters then transformer */}
      <TxIcon cx={230} cy={120} />
      <line x1="150" y1="100" x2="192" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="120" y1="140" x2="192" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="192" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="192" y1="140" x2="200" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <text x="192" y="160" className="fill-neutral-500 font-mono text-[8px]">HV</text>
      <text x="252" y="160" className="fill-neutral-500 font-mono text-[8px]">LV</text>

      {/* secondary: V2 across, A2 + S2 to load */}
      <line x1="260" y1="100" x2="340" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="332" cy="140" r="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="348" cy="140" r="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <line x1="332" y1="140" x2="346" y2="132" stroke="currentColor" strokeWidth="1.5" />
      <text x="340" y="126" textAnchor="middle" className="fill-neutral-500 font-mono text-[8px]">S2</text>
      <line x1="260" y1="140" x2="330" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="348" y1="140" x2="356" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <polyline points="356,140 362,124 350,108 362,92 350,76" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="356" y1="76" x2="356" y2="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="0" />
      <line x1="340" y1="100" x2="356" y2="76" stroke="currentColor" strokeWidth="1.5" />
      <text x="352" y="112" textAnchor="end" className="fill-neutral-500 font-mono text-[7px]">LOAD</text>

      <MeterBadge at={[140, 100]} id="V1" label="V1" active={activeMeter === 'V1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[176, 100]} id="A1" label="I1" active={activeMeter === 'A1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[176, 140]} id="W1" label="Pin" active={activeMeter === 'W1'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[290, 100]} id="V2" label="V2" active={activeMeter === 'V2'} playing={playing} onMeter={onMeter} labelSide="bottom" />
      <MeterBadge at={[290, 140]} id="A2" label="I2" active={activeMeter === 'A2'} playing={playing} onMeter={onMeter} labelSide="bottom" />

      {playing && (
        <g className="text-accent">
          <FlowDots path="M 24 100 L 192 100" dur={3} />
          <FlowDots path="M 260 100 L 340 100" dur={3} />
        </g>
      )}
    </svg>
  )
}
