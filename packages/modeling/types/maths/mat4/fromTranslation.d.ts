/**
 * Creates a matrix from a vector translation.
 * This is equivalent to (but much faster than):
 *
 *     mat4.identity(dest)
 *     mat4.translate(dest, dest, vec)
 *
 * @param {Mat4} out - receiving matrix
 * @param {Vec3} vector - offset (vector) of translation
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.fromTranslation
 * @example
 * let matrix = fromTranslation(create(), [1, 2, 3])
 */
export declare const fromTranslation: (out: Mat4, vector: Vec3) => Mat4;
