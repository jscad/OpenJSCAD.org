/**
 * Create a matrix for mirroring about the given plane.
 *
 * @param {Mat4} out - receiving matrix
 * @param {Vec4} plane - plane of which to mirror the matrix
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.mirrorByPlane
 */
export declare const mirrorByPlane: (out: Mat4, plane: Vec4) => Mat4;
