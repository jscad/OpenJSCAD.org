/**
 * Construct an axis-aligned solid cuboid in three dimensional space.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec3} [options.center=[0, 0, 0]] - center of cuboid
 * @param {Vec3} [options.size=[2, 2, 2]] - dimensions of cuboid; width, depth, height
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.cuboid
 *
 * @example
 * let myshape = cuboid({ size: [5, 10, 5] })
 */
export declare const cuboid: (options?: {
    center?: Vec3;
    size?: Vec3;
}) => Geom3;
