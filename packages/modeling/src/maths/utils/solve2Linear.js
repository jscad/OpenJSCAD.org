/**
 * Solve a system of two linear equations with two unknowns:
 *   a * x + b * y = u
 *   c * x + d * y = v
 *
 * @param {number} a - coefficient of x in first equation
 * @param {number} b - coefficient of y in first equation
 * @param {number} c - coefficient of x in second equation
 * @param {number} d - coefficient of y in second equation
 * @param {number} u - constant term in first equation
 * @param {number} v - constant term in second equation
 * @returns {Vec2} solution [x, y]
 * @alias module:modeling/maths/utils.solve2Linear
 */
export const solve2Linear = (a, b, c, d, u, v) => {
  const det = a * d - b * c
  const invdet = 1.0 / det
  let x = u * d - b * v
  let y = -u * c + a * v
  x *= invdet
  y *= invdet
  return [x, y]
}
