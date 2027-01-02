/**
 * Calculates the tangent at a specific arc length along a bezier easing curve.
 *
 * For multidimensional curves, the tangent is the slope of each dimension at the given arc length.
 *
 * @param {Number} t - the position of which to calculate the tangent value; 0 < t < 1
 * @param {Bezier} bezier - a bezier curve
 * @return {Array | Number} the tangent at the requested position.
 * @alias module:modeling/bezier.tangentAt
 *
 * @example
 * const b = bezier.create([[0,0,0], [0,5,10], [10,0,-5], [10,10,10]])
 * let tangent = bezier.tangentAt(t, b)
 */
export declare const tangentAt: (t: number, bezier: Bezier) => any[] | number;
