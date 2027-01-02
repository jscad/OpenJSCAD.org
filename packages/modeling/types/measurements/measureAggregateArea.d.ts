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
export declare const measureAggregateArea: (...geometries: Geometry[]) => number;
