import { Geometry } from '../../geometries/types'
import RecursiveArray from '../../utils/recursiveArray'

export default snap

declare function snap<T extends Geometry>(geometry: T): T
declare function snap<T extends Geometry>(...geometries: RecursiveArray<T>): Array<T>
declare function snap(...geometries: RecursiveArray<Geometry>): Array<Geometry>
