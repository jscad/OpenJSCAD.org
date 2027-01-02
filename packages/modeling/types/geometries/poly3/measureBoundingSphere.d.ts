/**
 * Measure the bounding sphere of the given polygon.
 *
 * @param {Vec4} out - receiving vector
 * @param {Poly3} polygon - the polygon to measure
 * @returns {Vec4} the computed bounding sphere; center vertex (3D) and radius
 * @alias module:modeling/poly3.measureBoundingSphere
 *
 * @example
 * const bounds = poly2.measureBoundingSphere(polyA)
 */
export declare const measureBoundingSphere: (out: Vec4, polygon: Poly3) => Vec4;
/**
 * Measure the bounding sphere of the given polygon.
 *
 * This version maintains a cache, retrievning previously calculated bounds if found.
 *
 * @param {Poly3} polygon - the polygon to measure
 * @returns {Vec4} the computed bounding sphere; center vertex (3D) and radius
 * @alias module:modeling/geometries/poly3.measureBoundingSphere
 */
export declare const measureBoundingSphereAndCache: (polygon: Poly3) => Vec4;
