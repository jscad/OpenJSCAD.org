/**
 * Generate a collision-free 53-bit safe spatial integer hash for the given vector,
 * using the metrics for spacing, min, and max bounds.
 *
 * Two vectors produce the exact same hash if and only if they fall into the exact same grid cell.
 *
 * @param {Vec3} vector - vector to hash
 * @param {Metrics} metrics - metrics with spacing, minX, minY, minZ, maxY, maxZ
 * @returns {Number} hash
 * @alias module:modeling/maths/vec3.hash
 */
export declare const hash: (vector: Vec3, metrics: Metrics) => number;
