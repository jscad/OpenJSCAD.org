/**
 * Create a set of offset points from the given points using the given options (if any).
 *
 * @param {Object} options - options for offset
 * @param {number} [options.delta=1] - delta of offset (+ to exterior, - from interior)
 * @param {'edge'|'chamfer'|'round'} [options.corners='edge'] - type corner to create during expansion; edge, chamfer, round
 * @param {number} [options.segments=16] - number of segments when creating round corners
 * @param {boolean} [options.closed=false] - is the last point connected back to the first point?
 * @param {Array<Vec2>} points - array of 2D points
 * @returns {Array<Vec2>} new set of offset points, plus points for each corner
 * @alias module:modeling/offsets.offsetFromPoints
 */
export declare const offsetFromPoints: (options: {
    delta?: number;
    corners?: 'edge' | 'chamfer' | 'round';
    segments?: number;
    closed?: boolean;
}, points: Array<Vec2>) => Array<Vec2>;
