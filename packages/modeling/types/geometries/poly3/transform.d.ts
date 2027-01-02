/**
 * Transform the given polygon using the given matrix.
 *
 * @param {Mat4} matrix - the matrix to transform with
 * @param {Poly3} polygon - the polygon to transform
 * @returns {Poly3} a new polygon
 * @alias module:modeling/poly3.transform
 *
 * @example
 * const newPoly = poly3.transform(oldPoly)
 */
export declare const transform: (matrix: Mat4, polygon: Poly3) => Poly3;
