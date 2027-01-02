/**
 * Generate a safe 53-bit unsigned spatial integer hash for the given vector,
 * using the metrics for epsilon, spacing, min and max values.
 *
 * Two points produce the exact same hash if and only if they fall into the exact same grid cell.
 *
 * @param {Vec2} vector - vector to hash
 * @param {Metrics} metrics - metrics with epsilon, minX, minY
 * @returns {Number} hash
 * @alias module:modeling/maths/vec2.hash
 */
export declare const hash: (vector: Vec2, metrics: Metrics) => number;
