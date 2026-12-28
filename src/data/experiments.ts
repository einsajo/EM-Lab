import type { Experiment } from './types'
import { MACHINE_GROUPS } from './groups'

/**
 * The 13 core syllabus experiments, grouped by machine type
 * (spec_phase1 §2, index box 3). All are Phase 2 builds — the data is real,
 * the experiment pages are placeholders.
 */
export const EXPERIMENTS: Experiment[] = [
  // DC Machines
  { sNo: 1, id: 'dc-occ', title: 'Magnetization (OCC) Characteristics of a DC Shunt Generator', machineGroup: 'dc-machines', status: 'phase-2' },
  { sNo: 2, id: 'dc-shunt-gen-load', title: 'Load Test on a DC Shunt Generator', machineGroup: 'dc-machines', status: 'phase-2' },
  { sNo: 3, id: 'dc-speed-control', title: 'Speed Control of a DC Shunt Motor (Armature & Field Control)', machineGroup: 'dc-machines', status: 'phase-2' },
  { sNo: 4, id: 'swinburnes-test', title: "Swinburne's Test on a DC Shunt Machine", machineGroup: 'dc-machines', status: 'phase-2' },
  { sNo: 5, id: 'hopkinsons-test', title: "Hopkinson's (Regenerative) Test on DC Shunt Machines", machineGroup: 'dc-machines', status: 'phase-2' },
  // 1-Phase Transformer
  { sNo: 6, id: 'oc-sc-test', title: 'OC & SC Tests on a Single-Phase Transformer', machineGroup: 'transformer-1ph', status: 'phase-2' },
  { sNo: 7, id: 'sumpners-test', title: "Sumpner's (Back-to-Back) Test on Single-Phase Transformers", machineGroup: 'transformer-1ph', status: 'phase-2' },
  { sNo: 8, id: 'scott-connection', title: 'Scott Connection of Single-Phase Transformers', machineGroup: 'transformer-1ph', status: 'phase-2' },
  // Induction Machines
  { sNo: 9, id: 'brake-test-cage', title: 'Brake Test on a 3-Phase Squirrel Cage Induction Motor', machineGroup: 'induction-machines', status: 'phase-2' },
  { sNo: 10, id: 'noload-blocked-rotor', title: 'No-Load & Blocked-Rotor Tests on a 3-Phase Slip Ring Induction Motor', machineGroup: 'induction-machines', status: 'phase-2' },
  // Synchronous Machines
  { sNo: 11, id: 'alternator-regulation-emf', title: 'Regulation of a 3-Phase Alternator by Synchronous Impedance (EMF) Method', machineGroup: 'synchronous-machines', status: 'phase-2' },
  { sNo: 12, id: 'v-curves', title: 'V & Inverted-V Curves of a 3-Phase Synchronous Motor', machineGroup: 'synchronous-machines', status: 'phase-2' },
  { sNo: 13, id: 'slip-test', title: 'Slip Test on a Salient-Pole Synchronous Machine (Xd & Xq)', machineGroup: 'synchronous-machines', status: 'phase-2' },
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
