import type { ComponentType } from 'react'
import type { SchematicProps } from './Badge'
import { AmmeterSchematic } from './AmmeterSchematic'
import { VoltmeterSchematic } from './VoltmeterSchematic'
import { WattmeterSchematic } from './WattmeterSchematic'
import { TachometerSchematic } from './TachometerSchematic'
import { RheostatSchematic } from './RheostatSchematic'
import { VariacSchematic } from './VariacSchematic'
import { StarterDcSchematic } from './StarterDcSchematic'
import { StarterAcSchematic } from './StarterAcSchematic'

export type { SchematicProps }

/** Schematic registry: instrument id (or `${id}-${variantId}`) → SVG component. */
export const SCHEMATICS: Record<string, ComponentType<SchematicProps>> = {
  ammeter: AmmeterSchematic,
  voltmeter: VoltmeterSchematic,
  wattmeter: WattmeterSchematic,
  tachometer: TachometerSchematic,
  rheostat: RheostatSchematic,
  variac: VariacSchematic,
  'starters-dc': StarterDcSchematic,
  'starters-ac': StarterAcSchematic,
}
