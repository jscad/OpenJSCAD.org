import { NEPS } from '../../maths/constants.js'
import { aboutEqualNormals } from '../../maths/utils/aboutEqualNormals.js'

import * as plane from '../../maths/plane/index.js'
import * as mat4 from '../../maths/mat4/index.js'
import * as vec2 from '../../maths/vec2/index.js'
import * as vec3 from '../../maths/vec3/index.js'

import * as geom2 from '../../geometries/geom2/index.js'
import * as geom3 from '../../geometries/geom3/index.js'
import * as poly3 from '../../geometries/poly3/index.js'

import { measureMetrics } from '../../measurements/measureMetrics.js'

import { unionGeom2 } from '../booleans/unionGeom2.js'

const projectGeom3 = (projPlane, geometry) => {
  const { epsilon } = measureMetrics(geometry)
  const epsilonArea = (epsilon * epsilon * Math.sqrt(3) / 4)

  if (epsilon < 0) return geom2.create()

  // project the polygons to the plane
  const polygons = geom3.toPolygons(geometry)
  let projPolys = []
  for (let i = 0; i < polygons.length; i++) {
    // only keep polygons that face the same direction as the projection plane
    if (vec3.dot(poly3.plane(polygons[i]), projPlane) <= NEPS) continue

    // project the polygon to the projection plane
    const newVertices = polygons[i].vertices.map((v) => {
      const projected = plane.projectionOfPoint(projPlane, v)
      return vec3.snap(projected, projected, epsilon)
    })
    const newPoly = poly3.create(newVertices)

    // only keep projected polygons that have a measurable area
    if (poly3.measureArea(newPoly) < epsilonArea) continue

    projPolys.push(newPoly)
  }

  // rotate the polygons to lay on X/Y axes if necessary
  if (!aboutEqualNormals(projPlane, [0, 0, 1])) {
    const rotation = mat4.fromVectorRotation(mat4.create(), projPlane, [0, 0, 1])
    projPolys = projPolys.map((p) => poly3.transform(rotation, p))
    // and filter collapsed polygons
    projPolys = projPolys.filter((p) => poly3.measureArea(p) >= epsilonArea)
  }

  // sort the polygons to allow the union to ignore small pieces efficiently
  projPolys = projPolys.sort((a, b) => poly3.measureArea(b) - poly3.measureArea(a))

  // convert polygons to geometry, snapping to epsilon to avoid sub-epsilon slivers during union
  const projGeoms = projPolys.map((p) => {
    const snapped = p.vertices.map((v) => vec2.snap(vec2.create(), v, epsilon))
    return geom2.create([snapped]) // create geom2 for union
  })

  let output = geom2.create()
  if (projGeoms.length > 0) {
    output = unionGeom2(projGeoms)
  }
  if (geometry.color) output.color = geometry.color
  return output
}

/**
 * Project the given 3D geometry on to the given plane.
 *
 * @param {Object} [options] - options for project
 * @param {Vec3} [options.axis=[0, 0, 1]] - the axis of the plane (default is Z axis)
 * @param {Vec3} [options.origin=[0, 0, 0]] - the origin of the plane
 * @param {...Object} objects - the list of 3D geometry to project
 * @returns {Geom2 | Array<Geom2>} the projected 2D geometry, or a list of 2D projected geometry
 * @alias module:modeling/extrusions.project
 *
 * @example
 * let myshape = project({}, sphere({ radius: 20, segments: 5 }))
 */
export const project = (options, ...objects) => {
  const defaults = {
    axis: [0, 0, 1], // Z axis
    origin: [0, 0, 0]
  }
  const { axis, origin } = Object.assign({ }, defaults, options)

  // create a plane from the options, and verify
  const normAxis = vec3.normalize(vec3.create(), axis)
  const projPlane = plane.fromNormalAndPoint(plane.create(), normAxis, origin)
  if (Number.isNaN(projPlane[0]) || Number.isNaN(projPlane[1]) || Number.isNaN(projPlane[2]) || Number.isNaN(projPlane[3])) {
    throw new Error('project: invalid axis or origin')
  }

  const results = objects.map((object) => {
    if (geom3.isA(object)) return projectGeom3(projPlane, object)
    if (Array.isArray(object)) return project({ axis, origin }, ...object)
    return object
  })
  return results.length === 1 ? results[0] : results
}
