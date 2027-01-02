/**
 * Rotates the given vector by the given angle.
 *
 * @param {Vec2} out - receiving vector
 * @param {Vec2|Vec3} vector - vector to rotate
 * @param {Vec2} origin - origin of the rotation
 * @param {number} radians - angle of rotation (radians)
 * @returns {Vec2} out
 * @alias module:modeling/maths/vec2.rotate
 */
export declare const rotate: (out: Vec2, vector: Vec2 | Vec3, origin: Vec2, radians: number) => Vec2;
