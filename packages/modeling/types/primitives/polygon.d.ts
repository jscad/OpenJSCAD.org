/**
 * Construct a polygon in two dimensional space from a list of points, or a list of points and paths.
 *
 * NOTE: The ordering of points is important, and must define a counter clockwise rotation of points.
 *
 * @param {Object} options - options for construction
 * @param {Array<Vec2> | Array<Array<Vec2>>} [options.points] - points of the polygon : either flat or nested array of 2D points
 * @param {Array<number> | Array<Array<number>>} [options.paths] - paths of the polygon : either flat or nested array of point indexes
 * @param {'counterclockwise' | 'clockwise'} [options.orientation='counterclockwise'] - orientation of points
 * @returns {Geom2} new 2D geometry
 * @alias module:modeling/primitives.polygon
 *
 * @example
 * let roof = [[10, 11], [0, 11], [5, 20]]
 * let wall = [[0, 0], [10, 0], [10, 10], [0, 10]]
 *
 * let poly = polygon({ points: roof })
 * or
 * let poly = polygon({ points: [roof, wall] })
 * or
 * let poly = polygon({ points: roof, paths: [0, 1, 2] })
 * or
 * let poly = polygon({ points: [roof, wall], paths: [[0, 1, 2], [3, 4, 5, 6]] })
 */
export declare const polygon: (options?: {
    points?: Array<Vec2> | Array<Array<Vec2>>;
    paths?: Array<number> | Array<Array<number>>;
    orientation?: 'counterclockwise' | 'clockwise';
}) => Geom2;
