import type { ComponentType } from 'react'
import { OccCurves, LoadCurves, EtaCurves, BrakeShuntCurves, BrakeSeriesCurves } from './DcGraphs'
import { TfCombinedCurves, TfLoadCurves } from './TfGraphs'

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
