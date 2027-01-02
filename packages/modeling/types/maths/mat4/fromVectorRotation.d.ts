/**
 * Create a matrix that rotates the given source to the given target vector.
 *
 * Each vector must be a directional vector with a length greater than zero.
 * @see https://gist.github.com/kevinmoran/b45980723e53edeb8a5a43c49f134724
 * @param {Mat4} out - receiving matrix
 * @param {Vec3} source - source vector
 * @param {Vec3} target - target vector
 * @returns {Mat4} a new matrix
 * @alias module:modeling/maths/mat4.fromVectorRotation
 * @example
 * let matrix = fromVectorRotation(create(), [1, 2, 2], [-3, 3, 12])
 */
export declare const fromVectorRotation: (out: Mat4, source: Vec3, target: Vec3) => Mat4;
