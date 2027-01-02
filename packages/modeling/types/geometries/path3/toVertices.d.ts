/**
 * Produces an array of vertices from the given geometry.
 *
 * Note: The returned array should not be modified as the data is shared with the geometry.
 *
 * @param {Path3} geometry - the geometry
 * @returns {Array} an array of vertices
 * @alias module:modeling/path3.toVertices
 *
 * @example
 * let sharedVertices = path3.toVertices(geometry)
 */
export declare const toVertices: (geometry: Path3) => any[];
