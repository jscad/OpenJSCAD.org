/**
 * Represents a 4x4 matrix which is column-major (when typed out it looks row-major).
 * @see fromValues().
 *
 * @typedef {[
 *   number, number, number, number,
 *   number, number, number, number,
 *   number, number, number, number,
 *   number, number, number, number
 * ]} Mat4
 */

/**
 * Creates a new identity matrix.
 *
 * @returns {Mat4} a new matrix
 * @alias module:modeling/maths/mat4.create
 */
export const create = () => [
  1, 0, 0, 0,
  0, 1, 0, 0,
  0, 0, 1, 0,
  0, 0, 0, 1
]
