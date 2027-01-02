/**
 * Determine whether the given matrix is the identity transform.
 * This is equivalent to (but much faster than):
 *
 *     mat4.equals(mat4.create(), matrix)
 *
 * @param {Mat4} matrix - the matrix
 * @returns {boolean} true if matrix is the identity transform
 * @alias module:modeling/maths/mat4.isIdentity
 * @example
 * if (mat4.isIdentity(myMatrix)) ...
 */
export declare const isIdentity: (matrix: Mat4) => boolean;
