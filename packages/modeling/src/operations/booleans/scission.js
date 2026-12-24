import { areAllShapesTheSameType } from '../../utils/areAllShapesTheSameType.js'
import { coalesce } from '../../utils/coalesce.js'

import * as geom2 from '../../geometries/geom2/index.js'
import * as geom3 from '../../geometries/geom3/index.js'

import { scissionGeom2 } from './scissionGeom2.js'
import { scissionGeom3 } from './scissionGeom3.js'
/**
 * Scission (divide) the given geometry into the component pieces.
 * The given geometries should be of the same type, either geom2 or geom3.
 *
 * @param {...Object} geometries - list of geometries
 * @returns {Array} list of pieces from each geometry
 * @alias module:modeling/booleans.scission
 *
 * @example
 * let figure = use('./my.stl')
 * let pieces = scission(figure)
 *
 * @example
 * +-------+            +-------+
 * |       |            |       |
 * |   +---+            | A +---+
 * |   |    +---+   =   |   |    +---+
 * +---+    |   |       +---+    |   |
 *      +---+   |            +---+   |
 *      |       |            |    B  |
 *      +-------+            +-------+
 */
export const scission = (...geometries) => {
  geometries = coalesce(geometries)

  if (geometries.length === 0) return undefined
  if (!areAllShapesTheSameType(geometries)) {
    throw new Error('scission arguments must be the same geometry type')
  }

  const results = geometries.map((object) => {
    if (geom2.isA(object)) return scissionGeom2(object)
    if (geom3.isA(object)) return scissionGeom3(object)
    if (Array.isArray(object)) return scission(...object)
    return object
  })
  return results.length === 1 ? results[0] : results
}
