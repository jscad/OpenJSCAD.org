/**
 * Construct a Z axis-aligned elliptic cylinder in three dimensional space.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec3} [options.center=[0, 0, 0]] - center of cylinder
 * @param {number} [options.height=2] - height of cylinder
 * @param {Vec2} [options.startRadius=[1, 1]] - radius of rounded start, must be two dimensional array
 * @param {number} [options.startAngle=0] - start angle of cylinder, in radians
 * @param {Vec2} [options.endRadius=[1, 1]] - radius of rounded end, must be two dimensional array
 * @param {number} [options.endAngle=TAU] - end angle of cylinder, in radians
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @returns {Geom3} new geometry
 * @alias module:modeling/primitives.cylinderElliptic
 *
 * @example
 * let myshape = cylinderElliptic({ height: 2, startRadius:, endRadius: [8, 3] })
 */
export declare const cylinderElliptic: (options?: {
    center?: Vec3;
    height?: number;
    startRadius?: Vec2;
    startAngle?: number;
    endRadius?: Vec2;
    endAngle?: number;
    segments?: number;
}) => Geom3;
