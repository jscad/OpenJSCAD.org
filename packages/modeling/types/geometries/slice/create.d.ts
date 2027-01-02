/**
 * Represents a 3D geometry consisting of a list of contours, where each contour consists of a list of planar vertices.
 *
 * @typedef {Object} Slice
 * @property {Array<Array<Vec3>>} contours - list of contours, each contour containing a list of 3D vertices
 * @property {Color} [color] - optional color
 *
 * @example
 * // data structure
 * {
 *   contours: [
 *     [[0,0,1], [4,0,1], [4,3,1]]
 *   ]
 * }
 */
export type Slice = {
    /**
     * - list of contours, each contour containing a list of 3D vertices
     */
    contours: Array<Array<Vec3>>;
    /**
     * - optional color
     */
    color?: Color;
};
/**
 * Creates a new slice from the given contours, or empty.
 *
 * NOTE: The slice (and all vertices) are assumed to be planar from the beginning.
 *
 * @param {Array} [contours] - a list of contours, where each contour contains a list of vertices (3D)
 * @returns {Slice} a new slice
 * @alias module:modeling/slice.create
 *
 * @example
 * const slice = slice.create([ [[0,0,1], [4,0,1], [4,3,1]] ])
 */
export declare const create: (contours?: any[]) => Slice;
