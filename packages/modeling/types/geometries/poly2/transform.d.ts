/**
 * Transform the given polygon using the given matrix.
 *
 * @param {Mat4} matrix - the matrix to transform with
 * @param {Poly2} polygon - the polygon to transform
 * @returns {Poly2} a new polygon
 * @alias module:modeling/poly2.transform
 *
 * @example
 * let newPoly = poly2.transfrom(oldPoly)
 */
export declare const transform: (matrix: Mat4, polygon: Poly2) => Poly2;
