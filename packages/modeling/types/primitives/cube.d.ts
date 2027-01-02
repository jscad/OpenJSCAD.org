/**
 * Construct an axis-aligned solid cube in three dimensional space with six square faces.
 * @see [cuboid]{@link module:modeling/primitives.cuboid} for more options
 *
 * @param {Object} [options] - options for construction
 * @param {Vec3} [options.center=[0, 0, 0]] - center of cube
 * @param {number} [options.size=2] - dimension of cube
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.cube
 *
 * @example
 * let myshape = cube({ size: 10 })
 */
export declare const cube: (options?: {
    center?: Vec3;
    size?: number;
}) => Geom3;
