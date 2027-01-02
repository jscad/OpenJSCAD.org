/**
 * Return the given geometry as a list of vertices, after applying transforms.
 *
 * Note: The returned array should not be modified as the vertices are shared with the geometry.
 *
 * @param {Geom3} geometry - the geometry
 * @return {Array} list of vertices, where each sub-array represents a polygon
 * @alias module:modeling/geom3.toVertices
 *
 * @example
 * let sharedVertices = geom3.toVertices(geometry)
 */
export declare const toVertices: (geometry: Geom3) => any[];
