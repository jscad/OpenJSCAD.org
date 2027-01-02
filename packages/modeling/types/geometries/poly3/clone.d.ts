/**
 * Create a deep clone of the given polygon.
 *
 * @param {Poly3} out - receiving polygon (or polygon to clone if called with 1 argument)
 * @param {Poly3} [polygon] - polygon to clone
 * @returns {Poly3} a new polygon
 * @alias module:modeling/poly3.clone
 *
 * @example
 * const newPoly = poly3.clone(oldPoly)
 */
export declare const clone: (out: Poly3, polygon?: Poly3) => Poly3;
