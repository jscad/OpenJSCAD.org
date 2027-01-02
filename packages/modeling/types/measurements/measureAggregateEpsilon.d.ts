/**
 * Measure the aggregated Epsilon for the given geometries.
 *
 * @param {...Object} geometries - the geometries to measure
 * @return {Number} the aggregated Epsilon for the given geometries
 * @alias module:modeling/measurements.measureAggregateEpsilon
 *
 * @example
 * let groupEpsilon = measureAggregateEpsilon(sphere(),cube())
 */
export declare const measureAggregateEpsilon: (...geometries: any[]) => number;
