import type { Experiment } from './types'
import { MACHINE_GROUPS } from './groups'

/**
 * The syllabus experiments, grouped by machine type.
 * DC Machines (3) and Transformers (2) are ACTIVE with full 5-slot content;
 * Induction and Synchronous stay Phase 2 placeholders.
 */
export const EXPERIMENTS: Experiment[] = [
  // DC Machines
  {
    sNo: 1,
    id: 'dc-occ-load',
    title: 'OCC and Load Test on Self-Excited DC Shunt Generator',
    machineGroup: 'dc-machines',
    status: 'active',
    parts: [
      { id: 'occ', label: 'Part A: OCC' },
      { id: 'load', label: 'Part B: Load Test' },
      { id: 'rsh', label: 'Part C: Field Rsh (V–I)' },
    ],
  },
  {
    sNo: 2,
    id: 'dc-swinburne-brake',
    title: "Swinburne's (No-Load) Test & Brake (Load) Test on DC Shunt Motor",
    machineGroup: 'dc-machines',
    status: 'active',
    parts: [
      { id: 'swinburne', label: "Part A: Swinburne's" },
      { id: 'brake', label: 'Part B: Brake Test' },
      { id: 'ra', label: 'Part C: Armature Ra (V–I)' },
    ],
  },
  {
    sNo: 3,
    id: 'dc-series-brake',
    title: 'Brake (Load) Test on DC Series Motor',
    machineGroup: 'dc-machines',
    status: 'active',
  },
  // 1-Phase Transformer
  {
    sNo: 4,
    id: 'tf-oc-sc',
    title: 'OC and SC Test on 1-Ph Transformer',
    machineGroup: 'transformer-1ph',
    status: 'active',
    parts: [
      { id: 'oc', label: 'OC Test (LV)' },
      { id: 'sc', label: 'SC Test (HV)' },
    ],
  },
  {
    sNo: 5,
    id: 'tf-load',
    title: 'Load Test on 1-Ph Transformer',
    machineGroup: 'transformer-1ph',
    status: 'active',
  },
  // Induction Machines — Phase 2
  { sNo: 6, id: 'brake-test-cage', title: 'Brake Test on a 3-Phase Squirrel Cage Induction Motor', machineGroup: 'induction-machines', status: 'phase-2' },
  { sNo: 7, id: 'noload-blocked-rotor', title: 'No-Load & Blocked-Rotor Tests on a 3-Phase Slip Ring Induction Motor', machineGroup: 'induction-machines', status: 'phase-2' },
  // Synchronous Machines — Phase 2
  { sNo: 8, id: 'alternator-regulation-emf', title: 'Regulation of a 3-Phase Alternator by Synchronous Impedance (EMF) Method', machineGroup: 'synchronous-machines', status: 'phase-2' },
  { sNo: 9, id: 'v-curves', title: 'V & Inverted-V Curves of a 3-Phase Synchronous Motor', machineGroup: 'synchronous-machines', status: 'phase-2' },
  { sNo: 10, id: 'slip-test', title: 'Slip Test on a Salient-Pole Synchronous Machine (Xd & Xq)', machineGroup: 'synchronous-machines', status: 'phase-2' },
]

export interface ExperimentGroup {
  groupId: Experiment['machineGroup']
  title: string
  experiments: Experiment[]
}

/** Experiments in record-book order, grouped under their machine family. */
export const GROUPED_EXPERIMENTS: ExperimentGroup[] = MACHINE_GROUPS.map(
  (group) => ({
    groupId: group.id,
    title: group.title,
    experiments: EXPERIMENTS.filter((exp) => exp.machineGroup === group.id),
  }),
)
