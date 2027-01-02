/**
 * Transforms the given line using the given matrix.
 *
 * @param {Line2} out - receiving line
 * @param {Line2} line - line to transform
 * @param {Mat4} matrix - matrix to transform with
 * @returns {Line2} out
 * @alias module:modeling/maths/line2.transform
 */
export declare const transform: (out: Line2, line: Line2, matrix: Mat4) => Line2;
