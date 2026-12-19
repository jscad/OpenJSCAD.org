import type { Geometry } from '../geometries/types.d.ts'
import type { RecursiveArray } from '../utils/recursiveArray.d.ts'

import type { Metrics } from './types.d.ts'

export function measureMetrics(geometry: Geometry): Metrics
export function measureMetrics(...geometries: RecursiveArray<Geometry | any>): Array<Metrics>
