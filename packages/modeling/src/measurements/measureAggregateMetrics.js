import { flatten } from '../utils/flatten.js'

import { measureAggregateBoundingBox } from './measureAggregateBoundingBox.js'

/**
 * Measure the aggregated metrics for the given geometries.
 *
 * @param {...Object} geometries - the geometries to measure
 * @return {Object} the aggregated metrics for the given geometries
 * @alias module:modeling/measurements.measureAggregateMetrics
 *
 * @example
 * let groupMetrics = measureAggregateMetrics( sphere(), cube() )
 */
export const measureAggregateMetrics = (...geometries) => {
  const bounds = measureAggregateBoundingBox(geometries)

  const minX = bounds[0][0]
  const minY = bounds[0][1]
  const minZ = bounds[0][2]
  const maxX = bounds[1][0]
  const maxY = bounds[1][1]
  const maxZ = bounds[1][2]
  const extent = Math.max(maxX - minX, maxY - minY, maxZ - minZ)

  // 1e-6 (0.000001) precision handling for 64 bit float drift (with non-zero floor)
  const epsilon = Math.max(extent * 1e-6, 1e-12)

  // spacing is kept wider than epsilon to group close vertices effectively
  let spacing = epsilon * 10
  const totalCells = ((maxX - minX) / spacing + 2) * ((maxY - minY) / spacing + 2) * ((maxZ - minZ) / spacing + 2)
  if (totalCells > Number.MAX_SAFE_INTEGER) {
    spacing *= Math.cbrt(totalCells / Number.MAX_SAFE_INTEGER) * 1.001
  }

  return { epsilon, spacing, minX, maxX, minY, maxY, minZ, maxZ }
}
