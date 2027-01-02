/**
 * Transform the given slice using the given matrix.
 *
 * @param {Mat4} matrix - transform matrix
 * @param {Slice} slice - slice to transform
 * @returns {Slice} the transformed slice
 * @alias module:modeling/slice.transform
 *
 * @example
 * const matrix = mat4.fromTranslation([1, 2, 3])
 * const newSlice = slice.transform(matrix, oldSlice)
 */
export declare const transform: (matrix: Mat4, slice: Slice) => Slice;
