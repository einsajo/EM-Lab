import type { ComponentType } from 'react'
import type { CircuitProps } from '../Flow'
import { DcCircuit } from './DcCircuit'
import { TransformerTwoWinding, TransformerEquivCircuit } from './TransformerCircuits'
import { InductionCage, InductionSlipRing, InductionSinglePhase } from './InductionCircuits'
import { SyncCircuit } from './SyncCircuit'

export type { CircuitProps }

/** Circuit registry: MachineCircuitDef.component → SVG component. */
export const CIRCUITS: Record<string, ComponentType<CircuitProps>> = {
  dc: DcCircuit,
  'xf-two': TransformerTwoWinding,
  'xf-eq': TransformerEquivCircuit,
  'im-cage': InductionCage,
  'im-slip': InductionSlipRing,
  'im-1ph': InductionSinglePhase,
  sync: SyncCircuit,
}
