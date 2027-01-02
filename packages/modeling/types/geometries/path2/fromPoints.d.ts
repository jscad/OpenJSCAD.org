/**
 * Create a new path from the given points.
 *
 * The points must be provided an array of points,
 * where each point is an array of two numbers.
 *
 * @param {Object} options - options for construction
 * @param {Boolean} [options.closed=false] - if the path should be open or closed
 * @param {Array} points - array of points (2D) from which to create the path
 * @returns {Path2} a new path
 * @alias module:modeling/path2.fromPoints
 *
 * @example
 * let newPath = path2.fromPoints({closed: true}, [[10, 10], [-10, 10]])
 */
export declare const fromPoints: (options: {
    closed?: boolean;
}, points: any[]) => Path2;
