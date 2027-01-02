/**
 * Determine if the given 3D geometry is convex.
 *
 * A polyhedron is convex if every vertex lies on or behind every face plane
 * (i.e., on the interior side of the plane).
 *
 * @param {Geom3} geometry - the geometry to test
 * @returns {Boolean} true if the geometry is convex
 * @alias module:modeling/geom3.isConvex
 *
 * @example
 * const cube = cuboid()
 * console.log(geom3.isConvex(cube)) // true
 */
export declare const isConvex: (geometry: Geom3) => boolean;
