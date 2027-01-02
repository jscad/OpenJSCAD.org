/**
 * Calculates the dot product of two vectors.
 *
 * @param {Vec3|Vec4} a - the first vector
 * @param {Vec3|Vec4} b - the second vector
 * @returns {number} dot product of a and b
 * @alias module:modeling/maths/vec3.dot
 */
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
