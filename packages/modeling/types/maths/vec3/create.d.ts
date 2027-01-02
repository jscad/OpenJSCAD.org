/**
 * Represents a three dimensional vector.
 * @see fromValues()
 *
 * @typedef {[number, number, number]} Vec3
 */
export type Vec3 = [number, number, number];
/**
 * Creates a new vector initialized to [0,0,0].
 *
 * @returns {Vec3} a new vector
 * @alias module:modeling/maths/vec3.create
 */
export declare const create: () => Vec3;
