/**
 * Append a series of points to the given geometry that represent an arc.
 *
 * This implementation follows the SVG specifications.
 * @see http://www.w3.org/TR/SVG/paths.html#PathDataEllipticalArcCommands
 *
 * @param {Object} options - options for construction
 * @param {Vec2} options.endpoint - end point of arc (REQUIRED)
 * @param {Vec2} [options.radius=[0,0]] - radius of arc (X and Y)
 * @param {Number} [options.xaxisRotation=0] - rotation (RADIANS) of the X axis of the arc with respect to the X axis of the coordinate system
 * @param {Boolean} [options.clockwise=false] - draw an arc clockwise with respect to the center point
 * @param {Boolean} [options.large=false] - draw an arc longer than TAU / 2 radians
 * @param {Number} [options.segments=16] - number of segments per full rotation
 * @param {Path2} geometry - the path of which to append the arc
 * @returns {Path2} a new path with the appended points
 * @alias module:modeling/path2.appendArc
 *
 * @example
 * let myShape = path2.fromPoints({}, [[27.5,-22.96875]]);
 * myShape = path2.appendPoints([[27.5,-3.28125]], myShape);
 * myShape = path2.appendArc({endpoint: [12.5, -22.96875], radius: [15, -19.6875]}, myShape);
 */
export declare const appendArc: (options: {
    endpoint: Vec2;
    radius?: Vec2;
    xaxisRotation?: number;
    clockwise?: boolean;
    large?: boolean;
    segments?: number;
}, geometry: Path2) => Path2;
