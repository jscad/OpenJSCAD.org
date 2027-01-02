/**
 * Measure the aggregated minimum and maximum bounds for the given geometries.
 *
 * @param {...Object} geometries - the geometries to measure
 * @return {Array} the aggregate min and max bounds for the given geometries, i.e. [[x,y,z],[X,Y,Z]]
 * @alias module:modeling/measurements.measureAggregateBoundingBox
 *
 * @example
 * let bounds = measureAggregateBoundingBox(sphere(),cube())
 */
export declare const measureAggregateBoundingBox: (...geometries: any[]) => any[];
