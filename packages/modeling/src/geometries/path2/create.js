import * as mat4 from '../../maths/mat4/index.js'

/**
 * Represents a 2D geometry consisting of a list of ordered points.
 *
 * @typedef {Object} Path2
 * @property {Array<Vec2>} points - list of ordered points
 * @property {boolean} isClosed - true if the path is closed where start and end points are the same
 * @property {Mat4} transforms - transforms to apply to the points, see transform()
 * @property {Color} [color] - color of the geometry
 * @property {Vec2} [lastBezierControlPoint] - last control point of a Bézier curve, if any
 *
 * @example
 * // data structure
 * {
 *   "points": [[0,0], [4,0], [4,3]],
 *   "isClosed": true,
 *   "transforms":,
 * }
 */

/**
 * Create an empty, open path.
 *
 * @param {Array} [points] - a list of points of which to create the path
 * @returns {Path2} a new path
 * @alias module:modeling/path2.create
 *
 * @example
 * let newPath = path2.create()
 */
export const create = (points = []) => ({ points: points, isClosed: false, transforms: mat4.create() })
