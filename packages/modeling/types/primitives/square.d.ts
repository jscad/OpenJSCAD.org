/**
 * Construct an axis-aligned square in two dimensional space with four equal sides at right angles.
 *
 * @see [rectangle]{@link module:modeling/primitives.rectangle} for more options
 * @param {Object} [options] - options for construction
 * @param {Vec2} [options.center=[0, 0]] - center of square
 * @param {number} [options.size=2] - dimension of square
 * @returns {Geom2} new 2D geometry
 * @alias module:modeling/primitives.square
 *
 * @example
 * let myshape = square({ size: 10 })
 */
export declare const square: (options?: {
    center?: Vec2;
    size?: number;
}) => Geom2;
