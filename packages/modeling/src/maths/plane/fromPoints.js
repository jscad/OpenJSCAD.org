import { normalize } from '../vec3/normalize.js'

/**
 * Create a plane from the given points.
 * @see Newells Method for Computing the Plane Equation of a Polygon
 *
 * @param {Plane} out - receiving plane
 * @param {...Vec3} vertices - list of points on the plane
 * @returns {Plane} out
 * @alias module:modeling/maths/plane.fromPoints
 */
export const fromPoints = (out, ...vertices) => {
  const len = vertices.length
  const normal = /** @type {Vec3} */ (/** @type {unknown} */ (out))

  if (len === 3) {
    const a = vertices[0]
    const b = vertices[1]
    const c = vertices[2]
    // Inline cross products (b - a) x (c - a)
    const bax = b[0] - a[0]
    const bay = b[1] - a[1]
    const baz = b[2] - a[2]
    const cax = c[0] - a[0]
    const cay = c[1] - a[1]
    const caz = c[2] - a[2]

    out[0] = bay * caz - baz * cay
    out[1] = baz * cax - bax * caz
    out[2] = bax * cay - bay * cax
    normalize(normal, normal)

    // Distance from 0,0,0
    out[3] = out[0] * a[0] + out[1] * a[1] + out[2] * a[2]

    return out
  }

  // Newell's method
  // Sum of unnormalized normal components
  let nx = 0
  let ny = 0
  let nz = 0

  let prev = vertices[len - 1]
  for (let i = 0; i < len; i++) {
    const curr = vertices[i]
    nx += (prev[1] - curr[1]) * (prev[2] + curr[2])
    ny += (prev[2] - curr[2]) * (prev[0] + curr[0])
    nz += (prev[0] - curr[0]) * (prev[1] + curr[1])
    prev = curr
  }

  out[0] = nx
  out[1] = ny
  out[2] = nz
  normalize(normal, normal)

  // Distance from 0,0,0
  const v0 = vertices[0]
  out[3] = out[0] * v0[0] + out[1] * v0[1] + out[2] * v0[2]

  return out
}
