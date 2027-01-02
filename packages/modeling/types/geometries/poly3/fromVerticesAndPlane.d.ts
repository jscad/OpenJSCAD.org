/**
 * Create a polygon from the given vertices and plane.
 *
 * NOTE: No checks are performed on the parameters.
 *
 * @param {Array} vertices - list of vertices (3D)
 * @param {Plane} plane - plane of the polygon
 * @returns {Poly3} a new polygon
 * @alias module:modeling/poly3.fromVerticesAndPlane
 */
export declare const fromVerticesAndPlane: (vertices: any[], plane: Plane) => Poly3;
