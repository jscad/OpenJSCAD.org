import * as mat4 from '../mat4/index.js'

import * as vec2 from '../vec2/index.js'
import * as vec3 from '../vec3/index.js'

/*
 * Class that defines the formula for convertion to/from orthonomal basis vectors.
 * @see https://www.kristakingmath.com/blog/orthonormal-basis-for-a-vector-set
 */
export class OrthonormalFormula {
  /**
   * Construct the standard basis formula from the given plane.
   * @param {Plane} plane - the plane of which to convert vertices to/from the orthonormal basis
   */
  constructor (plane) {
    // plane normal is one component
    this.plane = plane
    const normal = /** @type {Vec3} */ (/** @type {unknown} */ (plane))
    // orthogonal vector to plane normal is one component
    const rightVector = vec3.orthogonal(vec3.create(), normal)
    this.v = vec3.normalize(rightVector, vec3.cross(rightVector, normal, rightVector))
    // cross between plane normal and orthogonal vector is one component
    this.u = vec3.cross(vec3.create(), this.v, normal)

    this.planeOrigin = vec3.scale(vec3.create(), normal, plane[3])

    this.basisMap = new Map()
  }

  /**
   * Convert the basis formula to a projection matrix.
   * @return {Mat4} matrix which can be used to convert 3D vertices to 2D points
   */
  getProjectionMatrix () {
    return mat4.fromValues(
      this.u[0], this.v[0], this.plane[0], 0,
      this.u[1], this.v[1], this.plane[1], 0,
      this.u[2], this.v[2], this.plane[2], 0,
      0, 0, -this.plane[3], 1
    )
  }

  /**
   * Convert the basis formula to an inverse projection matrix.
   * @return {Mat4} matrix which can be used to convert 2D points to 3D vertices
   */
  getInverseProjectionMatrix () {
    return mat4.fromValues(
      this.u[0], this.u[1], this.u[2], 0,
      this.v[0], this.v[1], this.v[2], 0,
      this.plane[0], this.plane[1], this.plane[2], 0,
      this.planeOrigin[0], this.planeOrigin[1], this.planeOrigin[2], 1
    )
  }

  /**
   * Convert the given 3D vertex to a 2D point which exists in the orthonormal basis
   * @param {Vec3} vertex - 3D vertex which lies within the original basis (set)
   * @return {Vec2} - 2D point which lies within the orthonormal basis
   */
  to2D (vertex) {
    const point = vec2.fromValues(vec3.dot(vertex, this.u), vec3.dot(vertex, this.v))
    this.basisMap.set(point, vertex)
    return point
  }

  /**
   * Convert the given 2D point to a 3D vertex which exists in the original basis (set)
   * @param {Vec2} point - 2D point which lies within the orthonormal basis
   * @return {Vec3} - 3D vertex which lies within the original basis (set)
   */
  to3D (point) {
    // return the original vertex if possible, i.e. no floating point error
    const original = this.basisMap.get(point)
    if (original) return original

    // calculate a new 3D vertex from the orthonormal basis formula
    const u = this.u
    const v = this.v
    const o = this.planeOrigin
    const x = point[0]
    const y = point[1]
    return [
      o[0] + x * u[0] + y * v[0],
      o[1] + x * u[1] + y * v[1],
      o[2] + x * u[2] + y * v[2]
    ]
  }
}
