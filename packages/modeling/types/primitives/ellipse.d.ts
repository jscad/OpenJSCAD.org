/**
 * Construct an axis-aligned ellipse in two dimensional space.
 *
 * @see https://en.wikipedia.org/wiki/Ellipse
 * @param {Object} [options] - options for construction
 * @param {Vec2} [options.center=[0, 0]] - center of ellipse
 * @param {Vec2} [options.radius=[1, 1]] - radius of ellipse, along X and Y
 * @param {number} [options.startAngle=0] - start angle of ellipse, in radians
 * @param {number} [options.endAngle=TAU] - end angle of ellipse, in radians
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @returns {Geom2} new 2D geometry
 * @alias module:modeling/primitives.ellipse
 *
 * @example
 * let myshape = ellipse({ radius: [5, 10] })
 */
export declare const ellipse: (options?: {
    center?: Vec2;
    radius?: Vec2;
    startAngle?: number;
    endAngle?: number;
    segments?: number;
}) => Geom2;
