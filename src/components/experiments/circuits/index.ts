import { OccCircuit, DcLoadCircuit, SwinburneCircuit, BrakeShuntCircuit, BrakeSeriesCircuit, FieldResistanceCircuit, ArmResistanceCircuit } from './DcCircuits'
import { TfOcCircuit, TfScCircuit, TfLoadCircuit } from './TfCircuits'
import type { ExperimentCircuit } from './shared'

/** Experiment circuit registry: ExperimentContent.circuitId → component. */
export const CIRCUITS: Record<string, ExperimentCircuit> = {
  occ: OccCircuit,
  'dc-load': DcLoadCircuit,
  swinburne: SwinburneCircuit,
  'brake-shunt': BrakeShuntCircuit,
  'brake-series': BrakeSeriesCircuit,
  'field-resistance': FieldResistanceCircuit,
  'arm-resistance': ArmResistanceCircuit,
  'tf-oc': TfOcCircuit,
  'tf-sc': TfScCircuit,
  'tf-load': TfLoadCircuit,
}

export type { CircuitProps } from './shared'
