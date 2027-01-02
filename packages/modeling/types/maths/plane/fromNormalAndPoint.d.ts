/**
 * Represents a plane in 3D coordinate space as determined by a normal (perpendicular to the plane)
 * and distance from 0,0,0.
 *
 * The contents of the array are a normal [0,1,2] and a distance [3].
 * @see https://en.wikipedia.org/wiki/Hesse_normal_form
 */
/**
 * Create a new plane from the given normal and point values.
 *
 * @param {Plane} out - receiving plane
 * @param {Vec3} normal - directional vector
 * @param {Vec3} point - origin of plane
 * @returns {Plane} out
 * @alias module:modeling/maths/plane.fromNormalAndPoint
 */
export declare const fromNormalAndPoint: (out: Plane, normal: Vec3, point: Vec3) => Plane;
