/**
 * Measure the epsilon of the given geometries.
 *
 * Epsilon values are used in various functions to determine minimum distances between vertices, planes, etc.
 *
 * @param {...Object} geometries - the geometries to measure
 * @return {Number|Array} the epsilon, or a list of epsilons for each geometry
 * @alias module:modeling/measurements.measureEpsilon
 *
 * @example
 * let epsilon = measureEpsilon(sphere())
 */
export declare const measureEpsilon: (...geometries: any[]) => number | any[];
