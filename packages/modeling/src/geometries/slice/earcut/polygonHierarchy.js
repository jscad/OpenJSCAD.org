import * as vec2 from '../../../maths/vec2/index.js'
import * as vec3 from '../../../maths/vec3/index.js'

import * as geom2 from '../../geom2/index.js'

import { calculatePlane } from '../calculatePlane.js'

import { assignHoles } from './assignHoles.js'

/*
 * Constructs a polygon hierarchy which associates holes with their outer solids.
 * This class maps a 3D polygon onto a 2D space using an orthonormal basis.
 * It tracks the mapping so that points can be reversed back to 3D losslessly.
 */
export class PolygonHierarchy {
  /**
   * @param {Slice} slice
   */
  constructor (slice) {
    this.plane = calculatePlane(slice)
    const normal = /** @type {Vec3} */ (/** @type {unknown} */ (this.plane))

    // create an orthonormal basis
    // choose an arbitrary right hand vector, making sure it is somewhat orthogonal to the plane normal
    const rightVector = vec3.orthogonal([0, 0, 0], normal)
    const perp = vec3.cross(rightVector, normal, rightVector)
    this.v = vec3.normalize(perp, perp)
    this.u = vec3.cross([0, 0, 0], this.v, normal)

    // map from 2D to original 3D points
    this.basisMap = new Map()

    // project slice onto 2D plane
    const projected = slice.contours.map((part) => part.map((v) => this.to2D(v)))

    // compute polygon hierarchies, assign holes to solids
    const geometry = geom2.create(projected)
    this.roots = assignHoles(geometry)
  }

  /*
   * project a 3D point onto the 2D plane
   */
  to2D (vector3) {
    const vector2 = vec2.fromValues(vec3.dot(vector3, this.u), vec3.dot(vector3, this.v))
    this.basisMap.set(vector2, vector3)
    return vector2
  }

  /*
   * un-project a 2D point back into 3D
   */
  to3D (vector2) {
    // use a map to get the original 3D, no floating point error
    const original = this.basisMap.get(vector2)
    if (original) {
      return original
    } else {
      const u = this.u
      const v = this.v
      const p = this.plane
      const w = p[3]
      const x = vector2[0]
      const y = vector2[1]
      return [
        p[0] * w + x * u[0] + y * v[0],
        p[1] * w + x * u[1] + y * v[1],
        p[2] * w + x * u[2] + y * v[2]
      ]
    }
  }
}
