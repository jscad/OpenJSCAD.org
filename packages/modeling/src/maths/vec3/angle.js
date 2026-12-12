import { dot } from './dot.js'

/**
 * Calculate the angle between two vectors.
 *
 * @param {Vec3} a - first operand
 * @param {Vec3} b - second operand
 * @returns {number} angle (radians)
 * @alias module:modeling/maths/vec3.angle
 */
export const angle = (a, b) => {
  const ax = a[0]
  const ay = a[1]
  const az = a[2]
  const bx = b[0]
  const by = b[1]
  const bz = b[2]

  const cx = ay * bz - az * by
  const cy = az * bx - ax * bz
  const cz = ax * by - ay * bx

  const cross = Math.hypot(cx, cy, cz)
  const dot = ax * bx + ay * by + az * bz

  return Math.atan2(cross, dot)
}
