/**
 * Creates a matrix from the given angle around the X axis.
 * This is equivalent to (but much faster than):
 *
 *     mat4.identity(dest)
 *     mat4.rotateX(dest, dest, radians)
 *
 * @param {Mat4} out - receiving matrix
 * @param {number} radians - angle to rotate the matrix by
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.fromXRotation
 * @example
 * let matrix = fromXRotation(create(), TAU / 4)
 */
export declare const fromXRotation: (out: Mat4, radians: number) => Mat4;
