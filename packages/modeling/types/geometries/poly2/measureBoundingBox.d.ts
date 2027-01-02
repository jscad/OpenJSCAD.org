/**
 * Measure the min and max bounds of the given polygon.
 *
 * @param {Poly2} polygon - the polygon to measure
 * @returns {Array} an array of two vectors (2D);  minimum and maximum coordinates
 * @alias module:modeling/poly2.measureBoundingBox
 *
 * @example
 * const bounds = poly2.measureBoundingBox(geometry)
 */
export declare const measureBoundingBox: (polygon: Poly2) => any[];
