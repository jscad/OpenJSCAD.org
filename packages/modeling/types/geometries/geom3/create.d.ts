export type Geom3 = {
    /**
     * - list of polygons, each polygon containing three or more vertices
     */
    polygons: Array<Poly3>;
    /**
     * - transforms to apply to the polygons, see transform()
     */
    transforms: Mat4;
    /**
     * - color of the geometry
     */
    color?: Color;
};
/**
 * Represents a 3D geometry consisting of a list of polygons.
 *
 * @typedef {Object} Geom3
 * @property {Array<Poly3>} polygons - list of polygons, each polygon containing three or more vertices
 * @property {Mat4} transforms - transforms to apply to the polygons, see transform()
 * @property {Color} [color] - color of the geometry
 *
 * @example
 * {
 *   "polygons": [
 *     {"vertices": [[-1,-1,-1], [-1,-1,1], [-1,1,1], [-1,1,-1]]},
 *     {"vertices": [[1,-1,-1], [1,1,-1], [1,1,1], [1,-1,1]]},
 *     {"vertices": [[-1,-1,-1], [1,-1,-1], [1,-1,1], [-1,-1,1]]},
 *     {"vertices": [[-1,1,-1], [-1,1,1], [1,1,1], [1,1,-1]]},
 *     {"vertices": [[-1,-1,-1], [-1,1,-1], [1,1,-1], [1,-1,-1]]},
 *     {"vertices": [[-1,-1,1], [1,-1,1], [1,1,1], [-1,1,1]]}
 *   ],
 *   "transforms": [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 * }
 */
/**
 * Create a new 3D geometry, empty or composed of the given polygons.
 *
 * @param {Array} [polygons] - list of polygons, or undefined
 * @returns {Geom3} a new geometry
 * @alias module:modeling/geom3.create
 *
 * @example
 * let geometry = geom3.create()
 */
export declare const create: (polygons?: any[]) => Geom3;
