import type { MachineGroupId } from './types'

export interface MachineGroupMeta {
  id: MachineGroupId
  title: string
}

/** Display order + titles for the four machine families (spec_phase1 §4). */
export const MACHINE_GROUPS: MachineGroupMeta[] = [
  { id: 'dc-machines', title: 'DC Machines' },
  { id: 'transformer-1ph', title: '1-Phase Transformer' },
  { id: 'induction-machines', title: 'Induction Machines' },
  { id: 'synchronous-machines', title: 'Synchronous Machines' },
]
