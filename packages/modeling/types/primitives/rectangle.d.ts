/**
 * Construct an axis-aligned rectangle in two dimensional space with four sides at right angles.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec2} [options.center=[0, 0]] - center of rectangle
 * @param {Vec2} [options.size=[2, 2]] - dimension of rectangle, width and length
 * @returns {Geom2} new 2D geometry
 * @alias module:modeling/primitives.rectangle
 *
 * @example
 * let myshape = rectangle({ size: [10, 20] })
 */
export declare const rectangle: (options?: {
    center?: Vec2;
    size?: Vec2;
}) => Geom2;
