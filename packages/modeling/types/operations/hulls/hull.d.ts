/**
 * Create a convex hull of the given geometries.
 *
 * The given geometries should be of the same type, either geom2 or geom3 or path2.
 *
 * @param {...Object} geometries - list of geometries from which to create a hull
 * @returns {Geom2|Geom3|Path2} new geometry
 * @alias module:modeling/hulls.hull
 *
 * @example
 * let myshape = hull(rectangle({center: [-5,-5]}), ellipse({center: [5,5]}))
 *
 * @example
 * +-------+           +-------+
 * |       |           |        \
 * |   A   |           |         \
 * |       |           |          \
 * +-------+           +           \
 *                  =   \           \
 *       +-------+       \           +
 *       |       |        \          |
 *       |   B   |         \         |
 *       |       |          \        |
 *       +-------+           +-------+
 */
export declare const hull: (...geometries: any[]) => Geom2 | Geom3 | Path2;
