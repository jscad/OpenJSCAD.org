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
  let newGeometry = geometries.shift()
  // A - B - C = A - (B + C). Combining the subtrahends first lets non-overlapping ones be
  // merged cheaply, instead of repeatedly clipping the growing minuend against each one.
  if (geometries.length > 0) {
    const geometrySub = geometries.length > 1 ? unionGeom3(geometries) : geometries[0]
    newGeometry = subtractGeom3Sub(newGeometry, geometrySub)
  }

  newGeometry = retessellate(newGeometry)
  return newGeometry
}
