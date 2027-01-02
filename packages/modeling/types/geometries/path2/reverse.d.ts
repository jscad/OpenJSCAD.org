/**
 * Reverses the path so that the points are in the opposite order.
 *
 * This swaps the left (interior) and right (exterior) edges.
 *
 * @param {Path2} geometry - the path to reverse
 * @returns {Path2} a new path
 * @alias module:modeling/path2.reverse
 *
 * @example
 * let newPath = path2.reverse(oldPath)
 */
export declare const reverse: (geometry: Path2) => Path2;
