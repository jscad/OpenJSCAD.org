/**
 * Produces an array of polygons from the given geometry, after applying transforms.
 *
 * Note: The returned array should not be modified as the polygons are shared with the geometry.
 *
 * @param {Geom3} geometry - the geometry
 * @returns {Array} an array of polygons
 * @alias module:modeling/geom3.toPolygons
 *
 * @example
 * let sharedPolygons = geom3.toPolygons(geometry)
 */
export declare const toPolygons: (geometry: Geom3) => any[];
