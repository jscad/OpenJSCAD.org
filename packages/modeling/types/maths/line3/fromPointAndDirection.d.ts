/**
 * Create a line from the given point (origin) and direction.
 *
 * The point can be any random point on the line.
 * The direction must be a vector with positive or negative distance from the point.
 *
 * See the logic of fromPoints() for appropriate values.
 *
 * @param {Line3} out - receiving line
 * @param {Vec3} point - start point of the line segment
 * @param {Vec3} direction - direction of the line segment
 * @returns {Line3} out
 * @alias module:modeling/maths/line3.fromPointAndDirection
 */
export declare const fromPointAndDirection: (out: Line3, point: Vec3, direction: Vec3) => Line3;
