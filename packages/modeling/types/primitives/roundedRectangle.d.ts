/**
 * Construct an axis-aligned rectangle in two dimensional space with rounded corners.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec2} [options.center=[0, 0]] - center of rounded rectangle
 * @param {Vec2} [options.size=[2, 2]] - dimension of rounded rectangle; width and length
 * @param {number} [options.roundRadius=0.2] - round radius of corners
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @returns {Geom2} new 2D geometry
 * @alias module:modeling/primitives.roundedRectangle
 *
 * @example
 * let myshape = roundedRectangle({ size:, roundRadius: 2 })
 */
export declare const roundedRectangle: (options?: {
    center?: Vec2;
    size?: Vec2;
    roundRadius?: number;
    segments?: number;
}) => Geom2;
