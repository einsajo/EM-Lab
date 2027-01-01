import type { ComponentType } from 'react'
import { OccCurves, LoadCurves, EtaCurves, BrakeShuntCurves, BrakeSeriesCurves } from './DcGraphs'
import { TfCombinedCurves, TfLoadCurves } from './TfGraphs'
import { TfPredetermined } from './TfPredetermined'
import type { ObsRow } from '../../../data/types'

/** Experiment graph registry: GraphDef.id → component. */
export const GRAPHS: Record<string, ComponentType> = {
  'occ-curves': OccCurves,
  'load-curves': LoadCurves,
  'eta-curves': EtaCurves,
  'brake-shunt-curves': BrakeShuntCurves,
  'brake-series-curves': BrakeSeriesCurves,
  'tf-combined-curves': TfCombinedCurves,
  'tf-load-curves': TfLoadCurves,
}

/** Parametric graphs computed from entered readings: GraphDef.paramId → component. */
export const PARAM_GRAPHS: Record<string, ComponentType<{ allRows: Record<string, ObsRow[]> }>> = {
  'tf-predetermined': TfPredetermined,
}
