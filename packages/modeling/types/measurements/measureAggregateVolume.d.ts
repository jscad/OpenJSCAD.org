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
export declare const measureAggregateVolume: (...geometries: Geometry[]) => number;
