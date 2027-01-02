/**
 * Translate the matrix by the given offset vector.
 *
 * @param {Mat4} out - receiving matrix
 * @param {Mat4} matrix - matrix to translate
 * @param {Vec3} offsets - offset vector to translate by
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.translate
 */
export declare const translate: (out: Mat4, matrix: Mat4, offsets: Vec3) => Mat4;
