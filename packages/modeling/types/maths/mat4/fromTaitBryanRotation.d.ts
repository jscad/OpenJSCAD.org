/**
 * Creates a matrix from the given Tait–Bryan angles.
 *
 * Tait-Bryan Euler angle convention using active, intrinsic rotations around the axes in the order z-y-x.
 * @see https://en.wikipedia.org/wiki/Euler_angles
 *
 * @param {Mat4} out - receiving matrix
 * @param {number} yaw - Z rotation in radians
 * @param {number} pitch - Y rotation in radians
 * @param {number} roll - X rotation in radians
 * @returns {Mat4} out
 * @alias module:modeling/maths/mat4.fromTaitBryanRotation
 * @example
 * let matrix = fromTaitBryanRotation(create(), TAU / 4, 0, TAU / 2)
 */
export declare const fromTaitBryanRotation: (out: Mat4, yaw: number, pitch: number, roll: number) => Mat4;
