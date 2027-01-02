/**
 * Create a new 2D geometry from the given points.
 *
 * The direction (rotation) of the points is not relevant,
 * as the points can define a convex or a concave polygon.
 *
 * The geometry must not self intersect, i.e. the sides cannot cross.
 *
 * @param {Array} points - list of points in 2D space
 * @returns {Geom2} a new geometry
 * @alias module:modeling/geom2.fromPoints
 */
export declare const fromPoints: (points: any[]) => Geom2;
