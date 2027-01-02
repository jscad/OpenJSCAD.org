/**
 * Represents a convex 3D polygon consisting of a list of ordered vertices.
 *
 * @typedef {Object} Poly3
 * @property {Array<Vec3>} vertices - list of ordered vertices (3D)
 * @property {Color} [color] - optional color
 * @property {Plane} [plane] - optional plane, used internally for calculations
 *
 * @example
 * // data structure
 * {
 *   vertices: [[0,0,0], [4,0,0], [4,3,12]]
 * }
 */
export type Poly3 = {
    /**
     * - list of ordered vertices (3D)
     */
    vertices: Array<Vec3>;
    /**
     * - optional color
     */
    color?: Color;
    /**
     * - optional plane, used internally for calculations
     */
    plane?: Plane;
};
/**
 * Creates a new 3D polygon with initial values, or empty.
 *
 * @param {Array<Vec3>} [vertices] - a list of vertices (3D)
 * @returns {Poly3} a new polygon
 * @alias module:modeling/poly3.create
 *
 * @example
 * const polygon = poly3.create([[1, 0, 0], [0, 1, 0], [0, 0, 1]])
 */
export declare const create: (vertices?: Array<Vec3>) => Poly3;
