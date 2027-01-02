/**
 * Construct an axis-aligned ellipsoid in three dimensional space.
 *
 * @param {Object} [options] - options for construction
 * @param {Vec3} [options.center=[0, 0, 0]] - center of ellipsoid
 * @param {Vec3} [options.radius=[1, 1, 1]] - radius of ellipsoid, along X, Y and Z
 * @param {number} [options.segments=32] - number of segments to create per full rotation
 * @param {[Vec3, Vec3, Vec3]} [options.axes] - an array with three vectors for the x, y and z base vectors
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.ellipsoid
 *
 * @example
 * let myshape = ellipsoid({ radius: [5, 10, 20] })
 */
export declare const ellipsoid: (options?: {
    center?: Vec3;
    radius?: Vec3;
    segments?: number;
    axes?: [Vec3, Vec3, Vec3];
}) => Geom3;
