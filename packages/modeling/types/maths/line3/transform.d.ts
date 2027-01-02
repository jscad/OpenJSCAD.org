/**
 * Transforms the given line using the given matrix.
 *
 * @param {Line3} out - line to update
 * @param {Line3} line - line to transform
 * @param {Mat4} matrix - matrix to transform with
 * @returns {Line3} a new unbounded line
 * @alias module:modeling/maths/line3.transform
 */
export declare const transform: (out: Line3, line: Line3, matrix: Mat4) => Line3;
