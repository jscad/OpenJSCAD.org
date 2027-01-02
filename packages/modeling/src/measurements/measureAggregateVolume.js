import { flatten } from '../utils/flatten.js'

import { measureVolume } from './measureVolume.js'

/**
 * Measure the total (aggregate) volume for the given geometries.
 *
 * Note: This measurement will not account for overlapping geometry
 *
 * @param {...Geometry} geometries - the geometries to measure
 * @returns {number} the aggregate volume of the given geometries
 * @alias module:modeling/measurements.measureAggregateVolume
 *
 * @example
 * let totalVolume = measureAggregateVolume(sphere(), cube())
 */
export const measureAggregateVolume = (...geometries) => {
  geometries = flatten(geometries)
  const volumes = measureVolume(geometries)
  if (!Array.isArray(volumes)) {
    return volumes
  }
  return volumes.reduce((result, volume) => result + volume, 0)
}
