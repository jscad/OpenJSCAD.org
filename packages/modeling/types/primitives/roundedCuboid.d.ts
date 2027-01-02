/**
 * Construct an axis-aligned solid cuboid in three dimensional space with rounded corners.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec3} [options.center=[0, 0, 0]] - center of rounded cube
 * @param {Vec3} [options.size=[2, 2, 2]] - dimension of rounded cube; width, depth, height
 * @param {number} [options.roundRadius=0.2] - radius of rounded edges
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.roundedCuboid
 *
 * @example
 * let myCube = roundedCuboid({ size:, roundRadius: 2, segments: 16 })
 */
export declare const roundedCuboid: (options?: {
    center?: Vec3;
    size?: Vec3;
    roundRadius?: number;
    segments?: number;
}) => Geom3;
