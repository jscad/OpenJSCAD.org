import { create } from './create.js'

/**
 * Create a deep clone of the given polygon.
 *
 * @param {Poly3} out - receiving polygon (or polygon to clone if called with 1 argument)
 * @param {Poly3} [polygon] - polygon to clone
 * @returns {Poly3} a new polygon
 * @alias module:modeling/poly3.clone
 *
 * @example
 * const newPoly = poly3.clone(oldPoly)
 */
export const clone = (out, polygon) => {
  // support both clone(polygon) and clone(out, polygon) signatures
  if (polygon === undefined) {
    polygon = out
    out = create()
  }
  // deep clone of vertices
  out.vertices = polygon.vertices.map((v) => [v[0], v[1], v[2]])
  if (polygon.plane) {
    const p = polygon.plane
    out.plane = [p[0], p[1], p[2], p[3]]
  } else {
    delete out.plane
  }
  if (polygon.color) {
    out.color = /** @type {Color} */ (polygon.color.slice())
  }
  return out
}
