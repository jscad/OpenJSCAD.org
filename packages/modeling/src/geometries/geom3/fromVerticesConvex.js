import { hullPoints3 } from '../../operations/hulls/hullPoints3.js'
import { create } from './create.js'

/**
 * Construct a new 3D geometry from a list of unique vertices.
 *
 * The unique vertices are used to create a hull of the vertices.
 *
 * @param {Array} uniqueVertices - list of vertices to construct convex 3D geometry
 * @returns {Geom3} a new geometry
 * @alias module:modeling/geom3.fromVerticesConvex
 */
export const fromVerticesConvex = (uniqueVertices) => {
  if (!Array.isArray(uniqueVertices)) {
    throw new Error('the given vertices must be an array')
  }

  return create(hullPoints3(uniqueVertices))
}
