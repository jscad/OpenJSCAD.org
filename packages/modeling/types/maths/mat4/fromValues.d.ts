/**
 * Create a matrix with the given values.
 *
 * @param {number} m00 Component in column 0, row 0 position (index 0)
 * @param {number} m01 Component in column 0, row 1 position (index 1)
 * @param {number} m02 Component in column 0, row 2 position (index 2)
 * @param {number} m03 Component in column 0, row 3 position (index 3)
 * @param {number} m10 Component in column 1, row 0 position (index 4)
 * @param {number} m11 Component in column 1, row 1 position (index 5)
 * @param {number} m12 Component in column 1, row 2 position (index 6)
 * @param {number} m13 Component in column 1, row 3 position (index 7)
 * @param {number} m20 Component in column 2, row 0 position (index 8)
 * @param {number} m21 Component in column 2, row 1 position (index 9)
 * @param {number} m22 Component in column 2, row 2 position (index 10)
 * @param {number} m23 Component in column 2, row 3 position (index 11)
 * @param {number} m30 Component in column 3, row 0 position (index 12)
 * @param {number} m31 Component in column 3, row 1 position (index 13)
 * @param {number} m32 Component in column 3, row 2 position (index 14)
 * @param {number} m33 Component in column 3, row 3 position (index 15)
 * @returns {Mat4} a new matrix
 * @alias module:modeling/maths/mat4.fromValues
 * @example
 * let matrix = fromValues(
 *   1, 0, 0, 1,
 *   0, 1, 0, 0,
 *   0, 0, 1, 0,
 *   0, 0, 0, 1
 * )
 */
export declare const fromValues: (m00: number, m01: number, m02: number, m03: number, m10: number, m11: number, m12: number, m13: number, m20: number, m21: number, m22: number, m23: number, m30: number, m31: number, m32: number, m33: number) => Mat4;
