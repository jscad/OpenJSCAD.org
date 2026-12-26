import * as mat4 from '../mat4/index.js'
import * as vec3 from '../vec3/index.js'

import { fromPoints } from './fromPoints.js'
import { flip } from './flip.js'

/**
 * Transform the given plane using the given matrix
 *
 * @param {Plane} out - receiving plane
 * @param {Plane} plane - plane to transform
 * @param {Mat4} matrix - matrix to transform with
 * @return {Plane} out
 * @alias module:modeling/maths/plane.transform
 */
export const transform = (out, plane, matrix) => {
  const isMirror = mat4.isMirroring(matrix)
  const normal = /** @type {Vec3} */ (/** @type {unknown} */ (plane))
  // get two vectors in the plane:
  const u = vec3.orthogonal(vec3.create(), normal)
  vec3.cross(u, normal, u)
  const v = vec3.cross(vec3.create(), normal, u)
  // get 3 points in the plane (reusing u and v vectors)
  const point1 = vec3.scale(vec3.create(), normal, plane[3])
  const point2 = vec3.add(u, point1, u)
  const point3 = vec3.add(v, point1, v)
  // transform the points in-place:
  vec3.transform(point1, point1, matrix)
  vec3.transform(point2, point2, matrix)
  vec3.transform(point3, point3, matrix)
  // and create a new plane from the transformed points:
  fromPoints(out, point1, point2, point3)
  if (isMirror) {
    // the transform is mirroring so flip the plane
    flip(out, out)
  }
  return out
}
