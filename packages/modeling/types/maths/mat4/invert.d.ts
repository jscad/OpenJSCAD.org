/**
 * Creates an inverted copy of the given matrix.
 * Returns null if matrix is determinant is zero
 *
 * @author Julian Lloyd
 * code from https://github.com/jlmakes/rematrix/blob/master/src/index.js
 *
 * @param {Mat4} out - receiving matrix
 * @param {Mat4} matrix - matrix to invert
 * @returns {Mat4?} out
 * @alias module:modeling/maths/mat4.invert
 */
export declare const invert: (out: Mat4, matrix: Mat4) => Mat4 | null;
