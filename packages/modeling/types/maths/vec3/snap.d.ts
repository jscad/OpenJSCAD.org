/**
 * Snaps the coordinates of the given vector to the given epsilon.
 *
 * @param {Vec3} out - receiving vector
 * @param {Vec3} vector - vector to snap
 * @param {number} epsilon - epsilon of precision, less than 0
 * @returns {Vec3} out
 * @alias module:modeling/maths/vec3.snap
 */
export declare const snap: (out: Vec3, vector: Vec3, epsilon: number) => Vec3;
