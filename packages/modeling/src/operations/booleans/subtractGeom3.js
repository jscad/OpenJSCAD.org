const flatten = require('../../utils/flatten')

const retessellate = require('../modifiers/retessellate')

const subtractSub = require('./subtractGeom3Sub')
const union = require('./unionGeom3')

/*
 * Return a new 3D geometry representing space in this geometry but not in the given geometries.
 * Neither this geometry nor the given geometries are modified.
 * @param {...geom3} geometries - list of geometries
 * @returns {geom3} new 3D geometry
 */
const subtract = (...geometries) => {
  geometries = flatten(geometries)

  let newgeometry = geometries.shift()
  // A - B - C = A - (B + C). Combining the subtrahends first lets non-overlapping ones be
  // merged cheaply, instead of repeatedly clipping the growing minuend against each one.
  if (geometries.length > 1) geometries = [union(geometries)]
  geometries.forEach((geometry) => {
    newgeometry = subtractSub(newgeometry, geometry)
  })

  newgeometry = retessellate(newgeometry)
  return newgeometry
}

module.exports = subtract
