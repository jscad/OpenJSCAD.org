/**
 * Creates a matrix from a vector scaling.
 * This is equivalent to (but much faster than):
 *
 *     mat4.identity(dest)
 *     mat4.scale(dest, dest, vec)
 *
 * @param {Mat4} out - receiving matrix
 * @param {Vec3} vector - X, Y, Z factors by which to scale
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.fromScaling
 * @example
 * let matrix = fromScaling([1, 2, 0.5])
 */
export declare const fromScaling: (out: Mat4, vector: Vec3) => Mat4;
