/**
 * Rotate the given vector around the given origin, X axis only.
 *
 * @param {Vec3} out - receiving vector
 * @param {Vec3} vector - vector to rotate
 * @param {Vec3} origin - origin of the rotation
 * @param {number} radians - angle of rotation
 * @returns {Vec3} out
 * @alias module:modeling/maths/vec3.rotateX
 */
export declare const rotateX: (out: Vec3, vector: Vec3, origin: Vec3, radians: number) => Vec3;
