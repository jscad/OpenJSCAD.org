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
export const hash = (vector, metrics) => {
  const [x, y, z] = vector
  const invSpacing = 1.0 / metrics.spacing
  const strideY = Math.floor((metrics.maxY - metrics.minY) * invSpacing) + 2
  const strideZ = Math.floor((metrics.maxZ - metrics.minZ) * invSpacing) + 2

  const ix = Math.floor((x - metrics.minX) * invSpacing)
  const iy = Math.floor((y - metrics.minY) * invSpacing)
  const iz = Math.floor((z - metrics.minZ) * invSpacing)

  return (ix * strideY + iy) * strideZ + iz
}
