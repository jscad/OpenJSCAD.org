/**
 * Represents a four dimensional vector.
 * @see fromValues()
 *
 * @typedef {[number, number, number, number]} Vec4
 */
export type Vec4 = [number, number, number, number];
/**
 * Creates a new vector initialized to [0,0,0,0].
 *
 * @returns {Vec4} a new vector
 * @alias module:modeling/maths/vec4.create
 */
export declare const create: () => Vec4;
