/**
 * Produces an array of points from the given geometry.
 *
 * Note: The returned points should not be modified as the points are shared with the geometry.
 *
 * NOTE: The points returned do NOT define an order. Use toOutlines() for ordered points.
 *
 * @param {Geom2} geometry - the geometry
 * @returns {Array} an array of points
 * @alias module:modeling/geom2.toPoints
 *
 * @example
 * let sharedPoints = geom2.toPoints(geometry)
 */
export declare const toPoints: (geometry: Geom2) => any[];
