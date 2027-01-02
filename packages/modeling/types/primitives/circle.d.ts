/**
 * Construct a circle in two dimensional space where all points are at the same distance from the center.
 *
 * @see [ellipse]{@link module:modeling/primitives.ellipse} for more options
 * @param {Object} [options] - options for construction
 * @param {Vec2} [options.center=[0, 0]] - center of circle
 * @param {number} [options.radius=1] - radius of circle
 * @param {number} [options.startAngle=0] - start angle of circle, in radians
 * @param {number} [options.endAngle=TAU] - end angle of circle, in radians
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @returns {Geom2} new 2D geometry
 * @alias module:modeling/primitives.circle
 *
 * @example
 * let myshape = circle({ radius: 10 })
 */
export declare const circle: (options?: {
    center?: Vec2;
    radius?: number;
    startAngle?: number;
    endAngle?: number;
    segments?: number;
}) => Geom2;
