/**
 * Measure the metrics of the given geometries, i.e. epsilon, spacing, minX, maxX, minY, maxY, minZ, maxZ.
 *
 * Metrics are used for comparing points and creating hashes.
 *
 * @param {...Object} geometries - the geometries to measure
 * @return {Object} the metrics, or a list of metrics for each geometry
 * @alias module:modeling/measurements.measureMetrics
 *
 * @example
 * let metrics = measureMetrics(sphere())
 */
export declare const measureMetrics: (...geometries: any[]) => any;
