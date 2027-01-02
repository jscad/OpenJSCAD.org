/**
 * Measure the area of the given polygon.
 * @see 2000 softSurfer http://geomalgorithms.com
 *
 * @param {Poly3} polygon - the polygon to measure
 * @return {Number} area of the polygon
 * @alias module:modeling/poly3.measureArea
 *
 * @example
 * const area = poly3.measureArea(polyA)
 */
export declare const measureArea: (polygon: Poly3) => number;
