/**
 * Performs a linear interpolation between two vectors.
 *
 * @param {Vec3} out - receiving vector
 * @param {Vec3} a - first operand
 * @param {Vec3} b - second operand
 * @param {number} t - interpolant (0.0 to 1.0) applied between the two inputs
 * @returns {Vec3} out
 * @alias module:modeling/maths/vec3.lerp
 */
export declare const lerp: (out: Vec3, a: Vec3, b: Vec3, t: number) => Vec3;
