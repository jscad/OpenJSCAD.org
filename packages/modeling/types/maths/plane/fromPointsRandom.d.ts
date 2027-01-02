/**
 * Create a new plane from the given points like fromPoints,
 * but allow the vectors to be on one point or one line.
 * In such a case, a random plane through the given points is constructed.
 *
 * @param {Plane} out - receiving plane
 * @param {Vec3} a - 3D point
 * @param {Vec3} b - 3D point
 * @param {Vec3} c - 3D point
 * @returns {Plane} out
 * @alias module:modeling/maths/plane.fromPointsRandom
 */
export declare const fromPointsRandom: (out: Plane, a: Vec3, b: Vec3, c: Vec3) => Plane;
