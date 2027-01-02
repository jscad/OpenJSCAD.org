export type Geom2 = {
    /**
     * - list of outlines, where each outline is an ordered list of points
     */
    outlines: Array<Array<Vec2>>;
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
 * Represents a 2D geometry consisting of outlines, where each outline is an ordered list of points.
 *
 * @typedef {Object} Geom2
 * @property {Array<Array<Vec2>>} outlines - list of outlines, where each outline is an ordered list of points
 * @property {Mat4} transforms - transforms to apply to the polygons, see transform()
 * @property {Color} [color] - color of the geometry
 *
 * @example
 * // data structure
 * {
 *   "outlines": [[[-1,-1],[1,-1],[1,1],[-1,1]]],
 *   "transforms": [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
 * }
 */
/**
 * Create a new 2D geometry composed of outlines, either empty or containing the given outlines.
 *
 * @param {Array<Array<Vec2>>} [outlines] - list of outlines where each outline is an array of points
 * @returns {Geom2} a new geometry
 * @alias module:modeling/geom2.create
 *
 * @example
 * let myShape = geom2.create([ [[-1,-1], [1,-1], [1,1], [-1,1]] ])
 */
export declare const create: (outlines?: Array<Array<Vec2>>) => Geom2;
