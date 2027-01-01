import type { CircuitProps } from './shared'
import { Junction, Lab, DpstSwitch, FuseBox, VariacCoil, CoreTransformer, TankLoad, WattGauge } from './symbols'

const T = 'mx-auto block h-auto w-full min-w-[520px] max-w-[680px] text-neutral-100 [shape-rendering:geometricPrecision]'

interface WattBadgeProps {
  id: string
  label: string
  cx: number
  cy: number
  active: boolean
  onMeter: (id: string) => void
}

/** Tappable wattmeter gauge (M–L series, C–V zigzag, M–C shorted outside). */
function WattBadge({ id, label, cx, cy, active, onMeter }: WattBadgeProps) {
  return (
    <g
      onClick={() => onMeter(id)}
      className="group cursor-pointer outline-none focus-visible:opacity-100"
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onMeter(id)
        }
      }}
      aria-label={`Meter ${id} (${label})`}
    >
      <circle cx={cx} cy={cy} r="29" fill="transparent" stroke="none" />
      {/* M–C shorting link outside the gauge */}
      <line x1={cx - 26} y1={cy} x2={cx - 26} y2={cy + 14} stroke="currentColor" strokeWidth="1.5" />
      <line x1={cx - 26} y1={cy + 14} x2={cx - 16} y2={cy + 14} stroke="currentColor" strokeWidth="1.5" />
      <Junction x={cx - 26} y={cy} />
      <WattGauge cx={cx} cy={cy} active={active} />
      <Lab x={cx} y={cy + 48} t={`${id} (${label})`} size={9} cls={active ? 'fill-accent' : 'fill-neutral-400'} />
      {/* V lead to neutral, from gauge bottom right */}
      <line x1={cx + 10} y1={cy + 14} x2={cx + 10} y2={cy + 22} stroke="currentColor" strokeWidth="1.5" />
      <line x1={cx + 10} y1={cy + 22} x2={cx + 40} y2={cy + 22} stroke="currentColor" strokeWidth="1.5" />
      <line x1={cx + 40} y1={cy + 22} x2={cx + 40} y2={cy + 80} stroke="currentColor" strokeWidth="1.5" />
      <Junction x={cx + 40} y={cy + 80} />
      <Lab x={cx + 44} y={cy + 60} t="to N" size={7} anchor="start" />
    </g>
  )
}

function SupplyChain({ vLabel, wLabel, wActive, onW, transformer, }: {
  vLabel: string
  wLabel: string
  wActive: boolean
  onW: (id: string) => void
  transformer: React.ReactNode
}) {
  return (
    <g>
      <Lab x={16} y={30} t={vLabel} anchor="start" size={9} />
      <line x1="24" y1="52" x2="436" y2="52" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="200" x2="436" y2="200" stroke="currentColor" strokeWidth="1.5" />
      <DpstSwitch x={56} y1={52} y2={200} id="S1" />
      <FuseBox x={100} y={52} label="F" />
      <FuseBox x={100} y={200} label="NL" />
      {/* variac feed + output through wattmeter to transformer */}
      <line x1="150" y1="52" x2="150" y2="70" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={150} y={52} />
      <VariacCoil x={150} yTop={70} yBottom={182} />
      <line x1="150" y1="182" x2="150" y2="200" stroke="currentColor" strokeWidth="1.5" />
      <Junction x={150} y={200} />
      {transformer}
      <WattBadge id={wLabel.split(' ')[0]} label={wLabel.split(' ').slice(1).join(' ')} cx={248} cy={120} active={wActive} onMeter={onW} />
    </g>
  )
}

/** TF-1A: OC test — variac → V1/A1/W1 → LV, HV open. */
export function TfOcCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 440 240" className={T} role="img" aria-label="OC test circuit">
      <SupplyChain
        vLabel="240V 1-Ph 50Hz"
        wLabel="W1 Wo·LPF"
        wActive={activeMeter === 'W1'}
        onW={onMeter}
        transformer={
          <g>
            {/* output: variac E → A1(Io) → W1 → LV */}
            <line x1="172" y1="120" x2="186" y2="120" stroke="currentColor" strokeWidth="1.5" />
            {/* V1 (Vo) across variac output */}
            <Junction x={186} y={120} />
            <line x1="186" y1="120" x2="186" y2="150" stroke="currentColor" strokeWidth="1.5" />
            <line x1="186" y1="172" x2="186" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={186} y={200} />
            <line x1="214" y1="120" x2="227" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <line x1="269" y1="120" x2="334" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <CoreTransformer cx={360} cy={142} primary="LV" />
            <line x1="334" y1="153" x2="334" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={334} y={200} />
            {/* HV open stubs at its terminals */}
            <line x1="386" y1="120" x2="386" y2="106" stroke="currentColor" strokeWidth="1.5" />
            <line x1="386" y1="175" x2="386" y2="189" stroke="currentColor" strokeWidth="1.5" />
            <Lab x={396} y={124} t="HV·OPEN" anchor="start" size={8} />
            {/* meter badges */}
            <g
              onClick={() => onMeter('V1')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('V1')
                }
              }}
              aria-label="Meter V1 (Vo)"
            >
              <circle cx="186" cy="161" r="17" fill="transparent" stroke="none" />
              <circle cx="186" cy="161" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="186" cy="161" r="17" fill="transparent" stroke="none" />
              <circle cx="186" cy="161" r="12.5" strokeWidth="1.8" className={activeMeter === 'V1' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={186} y={165} t="V" size={10} cls={activeMeter === 'V1' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={186} y={186} t="V1 (Vo)" size={9} cls={activeMeter === 'V1' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
            <g
              onClick={() => onMeter('A1')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('A1')
                }
              }}
              aria-label="Meter A1 (Io)"
            >
              <circle cx="200" cy="120" r="17" fill="transparent" stroke="none" />
              <circle cx="200" cy="120" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="200" cy="120" r="17" fill="transparent" stroke="none" />
              <circle cx="200" cy="120" r="12.5" strokeWidth="1.8" className={activeMeter === 'A1' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={200} y={124} t="A" size={10} cls={activeMeter === 'A1' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={200} y={146} t="A1 (Io)" size={9} cls={activeMeter === 'A1' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
          </g>
        }
      />
    </svg>
  )
}

/** TF-1B: SC test — variac → V2/A2/W2 → HV, LV dead-shorted. */
export function TfScCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 440 240" className={T} role="img" aria-label="SC test circuit">
      <SupplyChain
        vLabel="240V 1-Ph 50Hz"
        wLabel="W2 Wsc·UPF"
        wActive={activeMeter === 'W2'}
        onW={onMeter}
        transformer={
          <g>
            <line x1="172" y1="120" x2="186" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={186} y={120} />
            <line x1="186" y1="120" x2="186" y2="150" stroke="currentColor" strokeWidth="1.5" />
            <line x1="186" y1="172" x2="186" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={186} y={200} />
            <line x1="214" y1="120" x2="227" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <line x1="269" y1="120" x2="334" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <CoreTransformer cx={360} cy={142} primary="HV" />
            <line x1="334" y1="175" x2="334" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={334} y={200} />
            {/* LV dead short: thick bold bar across the LV terminals */}
            <path d="M 386 120 L 398 120 L 398 153 L 386 153" stroke="currentColor" strokeWidth="3" fill="none" />
            <Lab x={398} y={176} t="SHORT" size={8} cls="fill-trap" />
            <g
              onClick={() => onMeter('V2')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('V2')
                }
              }}
              aria-label="Meter V2 (Vsc)"
            >
              <circle cx="186" cy="161" r="17" fill="transparent" stroke="none" />
              <circle cx="186" cy="161" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="186" cy="161" r="12.5" strokeWidth="1.8" className={activeMeter === 'V2' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={186} y={165} t="V" size={10} cls={activeMeter === 'V2' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={186} y={186} t="V2 (Vsc)" size={9} cls={activeMeter === 'V2' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
            <g
              onClick={() => onMeter('A2')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('A2')
                }
              }}
              aria-label="Meter A2 (Isc)"
            >
              <circle cx="200" cy="120" r="17" fill="transparent" stroke="none" />
              <circle cx="200" cy="120" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="200" cy="120" r="12.5" strokeWidth="1.8" className={activeMeter === 'A2' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={200} y={124} t="A" size={10} cls={activeMeter === 'A2' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={200} y={146} t="A2 (Isc)" size={9} cls={activeMeter === 'A2' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
          </g>
        }
      />
    </svg>
  )
}

/** TF-2: Load test — primary metered, secondary metered through S2 to the water load. */
export function TfLoadCircuit({ activeMeter, onMeter }: CircuitProps) {
  return (
    <svg viewBox="0 0 500 240" className={T} role="img" aria-label="Transformer load test circuit">
      <SupplyChain
        vLabel="240V 1-Ph 50Hz"
        wLabel="W1 Pin"
        wActive={activeMeter === 'W1'}
        onW={onMeter}
        transformer={
          <g>
            <line x1="172" y1="120" x2="186" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={186} y={120} />
            <line x1="186" y1="120" x2="186" y2="150" stroke="currentColor" strokeWidth="1.5" />
            <line x1="186" y1="172" x2="186" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={186} y={200} />
            <line x1="214" y1="120" x2="227" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <line x1="269" y1="120" x2="330" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <CoreTransformer cx={356} cy={142} primary="HV" />
            <line x1="330" y1="175" x2="330" y2="200" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={330} y={200} />

            {/* secondary loop: LV top terminal → top line → A2 → S2 → tank plate, LV bottom → return line */}
            <line x1="382" y1="98" x2="382" y2="120" stroke="currentColor" strokeWidth="1.5" />
            <line x1="382" y1="98" x2="419" y2="98" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={408} y={98} />
            <line x1="408" y1="98" x2="408" y2="139" stroke="currentColor" strokeWidth="1.5" />
            <line x1="408" y1="161" x2="408" y2="190" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={408} y={190} />
            <line x1="382" y1="153" x2="382" y2="190" stroke="currentColor" strokeWidth="1.5" />
            <line x1="382" y1="190" x2="453" y2="190" stroke="currentColor" strokeWidth="1.5" />

            {/* A2 (I2) inline, then SPST S2 to the live tank plate */}
            <line x1="441" y1="98" x2="455" y2="98" stroke="currentColor" strokeWidth="1.5" />
            <line x1="455" y1="98" x2="473" y2="90" stroke="currentColor" strokeWidth="1.5" />
            <Junction x={455} y={98} />
            <Junction x={475} y={98} />
            <Lab x={465} y={116} t="S2" size={8} />
            <line x1="475" y1="98" x2="493" y2="98" stroke="currentColor" strokeWidth="1.5" />
            <line x1="493" y1="98" x2="493" y2="118" stroke="currentColor" strokeWidth="1.5" />
            <TankLoad cx={473} cy={148} />
            <line x1="453" y1="178" x2="453" y2="190" stroke="currentColor" strokeWidth="1.5" />

            <g
              onClick={() => onMeter('V2')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('V2')
                }
              }}
              aria-label="Meter V2 (V2)"
            >
              <circle cx="408" cy="150" r="17" fill="transparent" stroke="none" />
              <circle cx="408" cy="150" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="408" cy="150" r="17" fill="transparent" stroke="none" />
              <circle cx="408" cy="150" r="12.5" strokeWidth="1.8" className={activeMeter === 'V2' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={408} y={154} t="V" size={10} cls={activeMeter === 'V2' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={408} y={186} t="V2 (V2)" size={9} cls={activeMeter === 'V2' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
            <g
              onClick={() => onMeter('A2')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('A2')
                }
              }}
              aria-label="Meter A2 (I2)"
            >
              <circle cx="430" cy="98" r="17" fill="transparent" stroke="none" />
              <circle cx="430" cy="98" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="430" cy="98" r="17" fill="transparent" stroke="none" />
              <circle cx="430" cy="98" r="12.5" strokeWidth="1.8" className={activeMeter === 'A2' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={430} y={102} t="A" size={10} cls={activeMeter === 'A2' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={430} y={124} t="A2 (I2)" size={9} cls={activeMeter === 'A2' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
            <g
              onClick={() => onMeter('V1')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('V1')
                }
              }}
              aria-label="Meter V1 (V1)"
            >
              <circle cx="186" cy="161" r="17" fill="transparent" stroke="none" />
              <circle cx="186" cy="161" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="186" cy="161" r="12.5" strokeWidth="1.8" className={activeMeter === 'V1' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={186} y={165} t="V" size={10} cls={activeMeter === 'V1' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={186} y={186} t="V1 (V1)" size={9} cls={activeMeter === 'V1' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
            <g
              onClick={() => onMeter('A1')}
              className="group cursor-pointer outline-none focus-visible:opacity-100"
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onMeter('A1')
                }
              }}
              aria-label="Meter A1 (I1)"
            >
              <circle cx="200" cy="120" r="17" fill="transparent" stroke="none" />
              <circle cx="200" cy="120" r="15.5" className="fill-none stroke-transparent group-focus-visible:stroke-accent" strokeWidth="1.5" />
              <circle cx="200" cy="120" r="12.5" strokeWidth="1.8" className={activeMeter === 'A1' ? 'fill-accent stroke-accent' : 'fill-bench stroke-neutral-300'} />
              <Lab x={200} y={124} t="A" size={10} cls={activeMeter === 'A1' ? 'fill-bench' : 'fill-neutral-200'} />
              <Lab x={200} y={146} t="A1 (I1)" size={9} cls={activeMeter === 'A1' ? 'fill-accent' : 'fill-neutral-400'} />
            </g>
          </g>
        }
      />
    </svg>
  )
}
