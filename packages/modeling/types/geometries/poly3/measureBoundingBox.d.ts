/**
 * Measure the bounding box of the given polygon.
 *
 * @param {Poly3} polygon - the polygon to measure
 * @returns {Array} an array of two vectors (3D);  minimum and maximum coordinates
 * @alias module:modeling/poly3.measureBoundingBox
 *
 * @example
 * const bounds = poly3.measureBoundingBox(polyA)
 */
export declare const measureBoundingBox: (polygon: Poly3) => any[];
