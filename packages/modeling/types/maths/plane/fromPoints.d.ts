/**
 * Create a plane from the given points.
 * @see Newells Method for Computing the Plane Equation of a Polygon
 *
 * @param {Plane} out - receiving plane
 * @param {...Vec3} vertices - list of points on the plane
 * @returns {Plane} out
 * @alias module:modeling/maths/plane.fromPoints
 */
export declare const fromPoints: (out: Plane, ...vertices: Vec3[]) => Plane;
