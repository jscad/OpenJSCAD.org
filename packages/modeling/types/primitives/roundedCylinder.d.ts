/**
 * Construct a Z axis-aligned solid cylinder in three dimensional space with rounded ends.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec3} [options.center=[0, 0, 0]] - center of cylinder
 * @param {number} [options.height=2] - height of cylinder
 * @param {number} [options.radius=1] - radius of cylinder
 * @param {number} [options.roundRadius=0.2] - radius of rounded edges
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.roundedCylinder
 *
 * @example
 * let myshape = roundedCylinder({ height: 10, radius: 2, roundRadius: 0.5 })
 */
export declare const roundedCylinder: (options?: {
    center?: Vec3;
    height?: number;
    radius?: number;
    roundRadius?: number;
    segments?: number;
}) => Geom3;
