/**
 * Construct a Z axis-aligned cylinder in three dimensional space.
 *
 * @see [cylinderElliptic]{@link module:modeling/primitives.cylinderElliptic} for more options
 * @param {Object} [options] - options for construction
 * @param {Vec3} [options.center=[0, 0, 0]] - center of cylinder
 * @param {number} [options.height=2] - height of cylinder
 * @param {number} [options.radius=1] - radius of cylinder (at both start and end)
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @returns {Geom3} new geometry
 * @alias module:modeling/primitives.cylinder
 *
 * @example
 * let myshape = cylinder({ height: 2, radius: 10 })
 */
export declare const cylinder: (options?: {
    center?: Vec3;
    height?: number;
    radius?: number;
    segments?: number;
}) => Geom3;
