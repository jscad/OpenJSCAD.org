import * as mat4 from '../../maths/mat4/index.js'
import * as plane from '../../maths/plane/index.js'

import * as geom2 from '../../geometries/geom2/index.js'
import * as geom3 from '../../geometries/geom3/index.js'
import * as path2 from '../../geometries/path2/index.js'
import * as path3 from '../../geometries/path3/index.js'
import * as slice from '../../geometries/slice/index.js'

/**
 * Mirror the given objects using the given options.
 * @param {Object} [options] - options for mirror
 * @param {Vec2|Vec3|Array<number>} [options.origin=[0, 0, 0]] - the origin of the plane
 * @param {Vec2|Vec3|Array<number>} [options.normal=[0, 0, 1]] - the normal vector of the plane
 * @param {...any} objects - the objects to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirror
 *
 * @example
 * let myshape = mirror({normal: [0, 0, 10]}, cube({center:, radius: [20, 25, 5]}))
 */
export const mirror = (options, ...objects) => {
  const defaults = {
    origin: [0, 0, 0],
    normal: [0, 0, 1] // Z axis
  }
  const { origin, normal } = Object.assign({}, defaults, options)

  const planeOfMirror = plane.fromNormalAndPoint(plane.create(), /** @type {Vec3} */ (normal), /** @type {Vec3} */ (origin))

  // verify the plane, i.e. check that the given normal was valid
  if (Number.isNaN(planeOfMirror[0])) {
    throw new Error('the given origin and normal do not define a proper plane')
  }

  const matrix = mat4.mirrorByPlane(mat4.create(), planeOfMirror)

  const results = objects.map((object) => {
    if (geom3.isA(object)) return geom3.transform(matrix, object)
    if (geom2.isA(object)) return geom2.transform(matrix, object)
    if (path2.isA(object)) return path2.transform(matrix, object)
    if (path3.isA(object)) return path3.transform(matrix, object)
    if (slice.isA(object)) return slice.transform(matrix, object)
    // handle recursive arrays
    if (Array.isArray(object)) return mirror(options, ...object)
    return object
  })
  return results.length === 1 ? results[0] : results
}

/**
 * Mirror the given objects about the X axis.
 * @param {...any} objects - the objects to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirrorX
 */
export const mirrorX = (...objects) => mirror({ normal: [1, 0, 0] }, ...objects)

/**
 * Mirror the given objects about the Y axis.
 * @param {...any} objects - the geometries to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirrorY
 */
export const mirrorY = (...objects) => mirror({ normal: [0, 1, 0] }, ...objects)

/**
 * Mirror the given objects about the Z axis.
 * @param {...any} objects - the geometries to mirror
 * @return {any} the mirrored object, or a list of mirrored objects
 * @alias module:modeling/transforms.mirrorZ
 */
export const mirrorZ = (...objects) => mirror({ normal: [0, 0, 1] }, ...objects)
