/**
 * Represents a Bézier easing function.
 *
 * @typedef {Object} Bezier
 * @property {Array<number>|Array<Array<number>>} points - The control points for the Bézier curve. The first and last point will also be the start and end of the curve
 * @property {string} pointType - A reference to the type and dimensionality of the points that the curve was created from
 * @property {number} dimensions - The dimensionality of the bezier
 * @property {Array<number>} permutations - A pre-calculation of the bezier algorithm's co-efficients
 * @property {Array<number>} tangentPermutations - A pre-calculation of the bezier algorithm's tangent co-efficients
 */
export type Bezier = {
    /**
     * - The control points for the Bézier curve. The first and last point will also be the start and end of the curve
     */
    points: Array<number> | Array<Array<number>>;
    /**
     * - A reference to the type and dimensionality of the points that the curve was created from
     */
    pointType: string;
    /**
     * - The dimensionality of the bezier
     */
    dimensions: number;
    /**
     * - A pre-calculation of the bezier algorithm's co-efficients
     */
    permutations: Array<number>;
    /**
     * - A pre-calculation of the bezier algorithm's tangent co-efficients
     */
    tangentPermutations: Array<number>;
};
/**
 * Creates an object representing a bezier easing curve.
 *
 * Bezier curves can have both an arbitrary number of control points, and an arbitrary number of dimensions.
 *
 * @param {Array} points - An array with at least 2 elements, either numbers or arrays of numbers. Arrays must have the same dimension.
 * @returns {Bezier} a new bezier data object
 * @alias module:modeling/bezier.create
 *
 * @example
 * const b = bezier.create([0,10]) // a linear progression from 0 to 10
 * const b = bezier.create([0, 0, 10, 10]) // a symmetrical cubic easing curve that starts slowly and ends slowly from 0 to 10
 * const b = bezier.create([0,0,0], [0,5,10], [10,0,-5], [10,10,10]]) // a cubic 3 dimensional easing curve that can generate position arrays for modelling
 */
export declare const create: (points: any[]) => Bezier;
