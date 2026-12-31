import type { ComponentType } from 'react'
import type { CircuitProps } from './IoTag'
import { DcCircuit } from './DcCircuit'
import { TransformerTwoWinding, TransformerEquivCircuit } from './TransformerCircuits'
import { SyncCircuit } from './SyncCircuit'

export type { CircuitProps }

/** Circuit registry: MachineCircuitDef.component → SVG component. */
export const CIRCUITS: Record<string, ComponentType<CircuitProps>> = {
  dc: DcCircuit,
  'xf-two': TransformerTwoWinding,
  'xf-eq': TransformerEquivCircuit,
  sync: SyncCircuit,
}
