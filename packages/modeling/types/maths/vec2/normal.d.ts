/**
 * Calculates the normal of the given vector.
 * The normal value is the given vector rotated 90 degrees.
 *
 * @param {Vec2} out - receiving vector
 * @param {Vec2|Vec3} vector - given value
 * @returns {Vec2} out
 * @alias module:modeling/maths/vec2.normal
 */
export declare const normal: (out: Vec2, vector: Vec2 | Vec3) => Vec2;
