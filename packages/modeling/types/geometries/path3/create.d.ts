export type Path3 = {
    /**
     * - list of ordered vertices
     */
    vertices: Array<Vec3>;
    /**
     * - true if the path is closed where start and end vertices are the same
     */
    isClosed: boolean;
    /**
     * - transforms to apply to the vertices, see transform()
     */
    transforms: Mat4;
    /**
     * - color of the geometry
     */
    color?: Color;
};
/**
 * Represents a 3D geometry consisting of a list of ordered vertices.
 *
 * @typedef {Object} Path3
 * @property {Array<Vec3>} vertices - list of ordered vertices
 * @property {boolean} isClosed - true if the path is closed where start and end vertices are the same
 * @property {Mat4} transforms - transforms to apply to the vertices, see transform()
 * @property {Color} [color] - color of the geometry
 *
 * @example
 * // data structure
 * {
 *   vertices: [[0,0,0], [4,0,0], [4,3,0]],
 *   isClosed: true,
 *   transforms:,
 * }
 */
/**
 * Create an empty, open path.
 *
 * @param {Array} [vertices] - a list of vertices of which to create the path
 * @returns {Path3} a new path
 * @alias module:modeling/path3.create
 *
 * @example
 * let pathA = path3.create()
 * let pathB = path3.create([[0,0,0], [4,0,0], [4,3,0]])
 */
export declare const create: (vertices?: any[]) => Path3;
