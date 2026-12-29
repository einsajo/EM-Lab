import type { ComponentType } from 'react'
import { AmmeterDemo } from './AmmeterDemo'
import { VoltmeterDemo } from './VoltmeterDemo'
import { WattmeterDemo } from './WattmeterDemo'
import { TachometerDemo } from './TachometerDemo'
import { RheostatDemo } from './RheostatDemo'
import { VariacDemo } from './VariacDemo'
import { StarterDemo } from './StarterDemo'

/** Demo registry: Instrument.demoId → Slot B animation component. */
export const DEMOS: Record<string, ComponentType> = {
  ammeter: AmmeterDemo,
  voltmeter: VoltmeterDemo,
  wattmeter: WattmeterDemo,
  tachometer: TachometerDemo,
  rheostat: RheostatDemo,
  variac: VariacDemo,
  'starter-dc': StarterDemo,
}
