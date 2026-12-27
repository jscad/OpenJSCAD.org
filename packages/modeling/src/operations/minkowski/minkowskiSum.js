import { areAllShapesTheSameType } from '../../utils/areAllShapesTheSameType.js'
import { coalesce } from '../../utils/coalesce.js'

import * as geom2 from '../../geometries/geom2/index.js'
import * as geom3 from '../../geometries/geom3/index.js'

import { minkowskiSumGeom2 } from './minkowskiSumGeom2.js'
import { minkowskiSumGeom3 } from './minkowskiSumGeom3.js'

/**
 * Compute the Minkowski sum of two geometries.
 *
 * NOTE: The given geometries should be of the same type, either geom2 or geom3.
 *
 * The Minkowski sum A ⊕ B is the set of all points a + b where a ∈ A and b ∈ B.
 * Geometrically, this "inflates" geometry A by the shape of geometry B.
 *
 * Common use cases:
 * - Offset a solid by a sphere to round all edges and corners
 * - Offset a solid by a cube to create chamfered edges
 * - Collision detection (if Minkowski sum contains origin, shapes overlap)
 *
 * For best performance, use convex geometries.
 *
 * Non-convex geometries are supported
 * when the second operand is convex, but this requires decomposition and much slower.
 *
 * @param {...Object} geometries - list of geometries
 * @returns {Geom2|Geom3} a new geometry
 * @alias module:modeling/minkowski
 *
 * @example
 * const { primitives, minkowski } = require('@jscad/modeling')
 * const cube = primitives.cuboid({ size: [10, 10, 10] })
 * const sphere = primitives.sphere({ radius: 2, segments: 16 })
 * const rounded = minkowski.minkowskiSum(cube, sphere)
 */
export const minkowskiSum = (...geometries) => {
  geometries = coalesce(geometries)

  if (geometries.length !== 2) {
    throw new Error('minkowskiSum requires exactly two geometries')
  }
  if (!areAllShapesTheSameType(geometries)) {
    throw new Error('minkowski arguments must be the same geometry type')
  }

  const geometry = geometries[0]
  if (geom2.isA(geometry)) return minkowskiSumGeom2(geometries)
  if (geom3.isA(geometry)) return minkowskiSumGeom3(geometries)
  throw new Error('minkowski unsupported geometry type')
}
