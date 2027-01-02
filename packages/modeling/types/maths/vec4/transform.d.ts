/**
 * Transform the given vector using the given matrix.
 *
 * @param {Vec4} out - receiving vector
 * @param {Vec4} vector - vector to transform
 * @param {Mat4} matrix - matrix to transform with
 * @returns {Vec4} out
 * @alias module:modeling/maths/vec4.transform
 */
export declare const transform: (out: Vec4, vector: Vec4, matrix: Mat4) => Vec4;
