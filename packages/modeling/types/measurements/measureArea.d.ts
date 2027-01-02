/**
 * Measure the area of the given geometries.
 *
 * @param {...Object} geometries - the geometries to measure
 * @return {Number|Array} the area, or a list of areas for each geometry
 * @alias module:modeling/measurements.measureArea
 *
 * @example
 * let area = measureArea(sphere())
 */
export declare const measureArea: (...geometries: any[]) => number | any[];
