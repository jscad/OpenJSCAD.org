import { flatten } from '../utils/flatten.js'

import { measureArea } from './measureArea.js'

/**
 * Measure the total (aggregate) area for the given geometries.
 *
 * Note: This measurement will not account for overlapping geometry
 *
 * @param {...Geometry} geometries - the geometries to measure
 * @returns {number} the aggregate surface area for the given geometries
 * @alias module:modeling/measurements.measureAggregateArea
 *
 * @example
 * let totalArea = measureAggregateArea(sphere(), cube())
 */
export const measureAggregateArea = (...geometries) => {
  geometries = flatten(geometries)
  const areas = measureArea(geometries)
  if (!Array.isArray(areas)) {
    return areas
  }
  return areas.reduce((result, area) => result + area, 0)
}
