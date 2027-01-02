import { EPS } from '../../../maths/constants.js'

import * as plane from '../../../maths/plane/index.js'
import * as vec3 from '../../../maths/vec3/index.js'

import * as poly3 from '../../../geometries/poly3/index.js'

import { splitLineSegmentByPlane } from './splitLineSegmentByPlane.js'

/**
 * @typedef {Object} SplitResult
 * @property {number} type
 * @property {Poly3 | null} front
 * @property {Poly3 | null} back
 */

/**
 * Split the given polygon by the given plane.
 *
 * The result is updated in place to improve performance (no allocation):
 *   result.type:
 *     0: coplanar-front
 *     1: coplanar-back
 *     2: front
 *     3: back
 *     4: spanning
 *
 * In case the polygon is spanning (4):
 *   result.front contains null or a polygon (front part)
 *   result.back contains null or a polygon (back part)
 *
 * @param {SplitResult} result - object to update with the result
 * @param {Plane} splane - plane to split across
 * @param {Poly3} polygon - polygon to split
 * @returns {SplitResult} the updated result object
 */
export const splitPolygonByPlane = (result, splane, polygon) => {
  const vertices = polygon.vertices
  const numVertices = vertices.length
  const pplane = poly3.plane(polygon)
  if (plane.equals(pplane, splane)) {
    result.type = 0
  } else {
    const snormal = /** @type {Vec3} */ (/** @type {unknown} */ (splane))
    let hasFront = false
    let hasBack = false
    const vertexIsBack = []
    const MINEPS = -EPS
    for (let i = 0; i < numVertices; i++) {
      const t = vec3.dot(snormal, vertices[i]) - splane[3]
      const isback = (t < MINEPS)
      vertexIsBack.push(isback)
      if (t > EPS) hasFront = true
      if (t < MINEPS) hasBack = true
    }

    if ((!hasFront) && (!hasBack)) {
      // all points coplanar
      const pnormal = /** @type {Vec3} */ (/** @type {unknown} */ (pplane))
      const t = vec3.dot(snormal, pnormal)
      result.type = (t >= 0) ? 0 : 1
    } else if (!hasBack) {
      // points only front of the plane
      result.type = 2
    } else if (!hasFront) {
      // points only back of the plane
      result.type = 3
    } else {
      // points span the plane
      // split the line segments by the plane
      const frontVertices = []
      const backVertices = []
      let isback = vertexIsBack[0]
      for (let vertexIndex = 0; vertexIndex < numVertices; vertexIndex++) {
        const vertex = vertices[vertexIndex]
        let nextVertexIndex = vertexIndex + 1
        if (nextVertexIndex >= numVertices) nextVertexIndex = 0
        const nextIsBack = vertexIsBack[nextVertexIndex]
        if (isback === nextIsBack) {
          // line segment is on one side of the plane
          isback ? backVertices.push(vertex) : frontVertices.push(vertex)
        } else {
          // line segment spans the plane
          const nextPoint = vertices[nextVertexIndex]
          const intersectionPoint = splitLineSegmentByPlane(splane, vertex, nextPoint)
          if (isback) {
            backVertices.push(vertex)
            backVertices.push(intersectionPoint)
            frontVertices.push(intersectionPoint)
          } else {
            frontVertices.push(vertex)
            frontVertices.push(intersectionPoint)
            backVertices.push(intersectionPoint)
          }
        }
        isback = nextIsBack
      }

      // remove duplicate vertices
      const EPS_SQUARED = EPS * EPS
      if (backVertices.length >= 3) {
        let prevVertex = backVertices[backVertices.length - 1]
        for (let vertexIndex = 0; vertexIndex < backVertices.length; vertexIndex++) {
          const vertex = backVertices[vertexIndex]
          if (vec3.squaredDistance(vertex, prevVertex) < EPS_SQUARED) {
            backVertices.splice(vertexIndex, 1)
            vertexIndex--
          }
          prevVertex = vertex
        }
      }
      if (frontVertices.length >= 3) {
        let prevVertex = frontVertices[frontVertices.length - 1]
        for (let vertexIndex = 0; vertexIndex < frontVertices.length; vertexIndex++) {
          const vertex = frontVertices[vertexIndex]
          if (vec3.squaredDistance(vertex, prevVertex) < EPS_SQUARED) {
            frontVertices.splice(vertexIndex, 1)
            vertexIndex--
          }
          prevVertex = vertex
        }
      }

      // assemble the result
      result.type = 4

      result.front = frontVertices.length >= 3 ? poly3.fromVerticesAndPlane(frontVertices, pplane) : null

      result.back = backVertices.length >= 3 ? poly3.fromVerticesAndPlane(backVertices, pplane) : null
    }
  }
  return result
}
