/**
 * Construct a new 3D geometry from a list of unique vertices.
 *
 * The unique vertices are used to create a hull of the vertices.
 *
 * @param {Array} uniqueVertices - list of vertices to construct convex 3D geometry
 * @returns {Geom3} a new geometry
 * @alias module:modeling/geom3.fromVerticesConvex
 */
export declare const fromVerticesConvex: (uniqueVertices: any[]) => Geom3;
