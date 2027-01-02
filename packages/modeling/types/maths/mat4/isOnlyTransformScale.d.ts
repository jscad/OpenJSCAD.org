/**
 * Determine whether the given matrix is only translate and/or scale.
 * This code returns true for TAU / 2 rotation as it can be interpreted as scale.
 *
 * @param {Mat4} matrix - the matrix
 * @returns {boolean} true if matrix is for translate and/or scale
 * @alias module:modeling/maths/mat4.isOnlyTransformScale
 */
export declare const isOnlyTransformScale: (matrix: Mat4) => boolean;
