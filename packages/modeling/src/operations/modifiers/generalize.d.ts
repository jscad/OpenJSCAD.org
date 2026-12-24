import { Geometry } from '../../geometries/types'
import RecursiveArray from '../../utils/recursiveArray'

export default generalize

export interface GeneralizeOptions {
  snap?: boolean
  simplify?: boolean
  triangulate?: boolean
}

declare function generalize<T extends Geometry>(options: GeneralizeOptions, geometry: T): T
declare function generalize<T extends Geometry>(options: GeneralizeOptions, ...geometries: RecursiveArray<T>): Array<T>
declare function generalize(options: GeneralizeOptions, ...geometries: RecursiveArray<Geometry>): Array<Geometry>
