/**
 * Rotates a matrix by the given angle about the given axis.
 *
 * @param {Mat4} out - receiving matrix
 * @param {Mat4} matrix - matrix to rotate
 * @param {number} radians - angle to rotate the matrix by
 * @param {Vec3} axis - axis to rotate around
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.rotate
 */
export declare const rotate: (out: Mat4, matrix: Mat4, radians: number, axis: Vec3) => Mat4;
