/**
 * Determine if the given points are inside the given polygon.
 *
 * @param {Array} points - a list of points, where each point is an array with X and Y values
 * @param {Poly2} polygon - a 2D polygon
 * @return {number} 1 if all points are inside, 0 if some or none are inside
 * @alias module:modeling/poly2.arePointsInside
 *
 * @example
 * if (poly2.arePointsInside([[0,0], [4,0], [4,3]], geometry) { ... }
 */
export declare const arePointsInside: (points: any[], polygon: Poly2) => number;
