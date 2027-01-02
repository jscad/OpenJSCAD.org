/**
 * Scales the coordinates of the given vector by a scalar number.
 *
 * @param {Vec3} out - receiving vector
 * @param {Vec3|Vec4} vector - vector to scale
 * @param {number} amount - amount to scale the vector by
 * @returns {Vec3} out
 * @alias module:modeling/maths/vec3.scale
 */
export declare const scale: (out: Vec3, vector: Vec3 | Vec4, amount: number) => Vec3;
