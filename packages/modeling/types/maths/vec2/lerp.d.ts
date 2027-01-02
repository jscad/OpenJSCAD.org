/**
 * Performs a linear interpolation between two vectors.
 *
 * @param {Vec2} out - receiving vector
 * @param {Vec2} a - first operand
 * @param {Vec2} b - second operand
 * @param {number} t - interpolation amount between the two vectors
 * @returns {Vec2} out
 * @alias module:modeling/maths/vec2.lerp
 */
export declare const lerp: (out: Vec2, a: Vec2, b: Vec2, t: number) => Vec2;
