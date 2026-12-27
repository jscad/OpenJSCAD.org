import type { Geom2 } from '../../geometries/geom2/type.d.ts'
import type { Geom3 } from '../../geometries/geom3/type.d.ts'
import type { RecursiveArray } from '../../utils/recursiveArray.d.ts'

export function scission(geometry: Geom2): Array<Geom2>
export function scission(geometry: Geom3): Array<Geom3>
export function scission(...geometries: Array<Geom2 | RecursiveArray<Geom2>>): Array<Array<Geom2>>
export function scission(...geometries: Array<Geom3 | RecursiveArray<Geom3>>): Array<Array<Geom3>>
export function scission(...geometries: Array<Geom2 | Geom3 | RecursiveArray<Geom2 | Geom3>>): Array<Array<Geom2 | Geom3>>
