import type { ExperimentModule } from '../types'
import { DC1 } from './dc1'
import { DC2 } from './dc2'
import { DC3 } from './dc3'
import { TF1 } from './tf1'
import { TF2 } from './tf2'

/** Experiment content registry: experiment id → module (parts + optional shared Slot 4/5). */
export const EXPERIMENT_CONTENT: Record<string, ExperimentModule> = {
  'dc-occ-load': DC1,
  'dc-swinburne-brake': DC2,
  'dc-series-brake': DC3,
  'tf-oc-sc': TF1,
  'tf-load': TF2,
}
