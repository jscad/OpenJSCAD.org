/**
 * Transforms the given vector using the given matrix.
 *
 * @param {Vec3} out - receiving vector
 * @param {Vec3} vector - vector to transform
 * @param {Mat4} matrix - transform matrix
 * @returns {Vec3} out
 * @alias module:modeling/maths/vec3.transform
 */
export declare const transform: (out: Vec3, vector: Vec3, matrix: Mat4) => Vec3;
