/**
 * Construct a polyhedron in three dimensional space from the given set of 3D vertices and faces.
 *
 * The faces can define outward or inward facing polygons (orientation).
 * However, each face must define a counterclockwise rotation of vertices which follows the right hand rule.
 * @param {Object} options - options for construction
 * @param {Array<Vec3>} [options.points] - list of points in 3D space
 * @param {Array<Array<number>>} [options.faces] - list of faces, where each face is a set of indexes into the points
 * @param {Array<Color>} [options.colors] - list of RGB or RGBA colors to apply to each face
 * @param {'outward' | 'inward'} [options.orientation='outward'] - orientation of faces
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.polyhedron
 *
 * @example
 * let myPoints = [, [10, -10, 0], [-10, -10, 0], [-10, 10, 0], [0, 0, 10] ]
 * let myFaces = [, [1, 2, 4], [2, 3, 4], [3, 0, 4], [1, 0, 3], [2, 1, 3] ]
 * let myShape = polyhedron({ points: myPoints, faces: myFaces, orientation: 'inward' })
 */
export declare const polyhedron: (options?: {
    points?: Array<Vec3>;
    faces?: Array<Array<number>>;
    colors?: Array<Color>;
    orientation?: 'outward' | 'inward';
}) => Geom3;
