/**
 * Calculates the value at a specific arc length along a bezier easing curve.
 *
 * @see {@link https://www.freecodecamp.org/news/nerding-out-with-bezier-curves-6e3c0bc48e2f/}
 *
 * @param {Number} t - the position of which to calculate the value; 0 < t < 1
 * @param {Bezier} bezier - a bezier curve
 * @returns {Array | Number} the value at the requested position
 * @alias module:modeling/bezier.valueAt
 *
 * @example
 * const b = bezier.create([0,0,0], [0,5,10], [10,0,-5], [10,10,10]])
 * let position = bezier.valueAt(t,b) // where 0 < t < 1
 */
export declare const valueAt: (t: number, bezier: Bezier) => any[] | number;
