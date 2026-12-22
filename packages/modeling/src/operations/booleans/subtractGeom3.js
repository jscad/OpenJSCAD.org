import { retessellate } from '../modifiers/retessellate.js'

import { subtractGeom3Sub } from './subtractGeom3Sub.js'
import { unionGeom3 } from './unionGeom3.js'

/*
 * Return a new 3D geometry representing space in this geometry but not in the given geometries.
 * Neither this geometry nor the given geometries are modified.
 * @param {Geom3[]} geometries - a flat list of 3D geometries
 * @returns {Geom3} new 3D geometry
 */
export const subtractGeom3 = (geometries) => {
  const newGeometry = geometries.shift()
  if (geometries.length === 0) return newGeometry

  // A - B - C = A - (B + C). Combining the subtrahends first lets non-overlapping ones be
  // merged cheaply, instead of repeatedly clipping the growing minuend against each one.
  const geometrySub = geometries.length === 1 ? geometries[0] : unionGeom3(geometries)
  return retessellate(subtractGeom3Sub(newGeometry, geometrySub))
}
