/**
 * Produces an array of vertices from the given slice.
 *
 * NOTE: The returned array should not be modified as the data is shared with the slice.
 *
 * @param {Slice} slice - the slice
 * @returns {Array} an array of 3D vertices
 * @alias module:modeling/slice.toVertices
 *
 * @example
 * let sharedVertices = slice.toVertices(slice)
 */
export declare const toVertices: (slice: Slice) => any[];
