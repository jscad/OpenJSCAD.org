/**
 * Create a new path from the given vertices.
 *
 * The vertices must be provided as an array of vertices,
 * where each vertex is an array of three numbers.
 *
 * @param {Object} options - options for construction
 * @param {Boolean} [options.closed=false] - if the path should be open or closed
 * @param {Array} vertices - array of vertices (3D) from which to create the path
 * @returns {Path3} a new path
 * @alias module:modeling/path3.fromVertices
 *
 * @example
 * my newPath = path3.fromVertices({closed: true}, [[10, 10, 10], [-10, 10, -10]])
 */
export declare const fromVertices: (options: {
    closed?: boolean;
}, vertices: any[]) => Path3;
