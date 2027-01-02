/**
 * Creates a matrix from the given angle around the Z axis.
 * This is equivalent to (but much faster than):
 *
 *     mat4.identity(dest)
 *     mat4.rotateZ(dest, dest, radians)
 *
 * @param {Mat4} out - receiving matrix
 * @param {number} radians - angle to rotate the matrix by
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.fromZRotation
 * @example
 * let matrix = fromZRotation(create(), TAU / 4)
 */
export declare const fromZRotation: (out: Mat4, radians: number) => Mat4;
