/**
 * Create a slice with a single contour from the given vertices.
 *
 * @param {Array} vertices - list of vertices, where each vertex is either 2D or 3D
 * @returns {Slice} a new slice
 * @alias module:modeling/slice.fromVertices
 *
 * @example
 * const vertices = [
 *   [0,  0, 3],
 *   [0, 10, 3],
 *   [0, 10, 6]
 * ]
 * const slice = slice.fromVertices(vertices)
 */
export declare const fromVertices: (vertices: any[]) => Slice;
