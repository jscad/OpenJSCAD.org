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
export declare const measureAggregateMetrics: (...geometries: any[]) => any;
