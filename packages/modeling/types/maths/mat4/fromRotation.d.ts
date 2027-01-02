/**
 * Creates a matrix from a given angle around a given axis
 * This is equivalent to (but much faster than):
 *
 *     mat4.identity(dest)
 *     mat4.rotate(dest, dest, rad, axis)
 *
 * @param {Mat4} out - receiving matrix
 * @param {number} rad - angle to rotate the matrix by
 * @param {Vec3} axis - axis of which to rotate around
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.fromRotation
 * @example
 * let matrix = fromRotation(create(), TAU / 4, [0, 0, 3])
 */
export declare const fromRotation: (out: Mat4, rad: number, axis: Vec3) => Mat4;
