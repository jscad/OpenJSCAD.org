import { flatten } from '../utils/flatten.js'

import * as vec2 from '../maths/vec2/index.js'
import * as vec3 from '../maths/vec3/index.js'

import * as geom2 from '../geometries/geom2/index.js'
import * as geom3 from '../geometries/geom3/index.js'
import * as path2 from '../geometries/path2/index.js'
import * as path3 from '../geometries/path3/index.js'
import * as poly3 from '../geometries/poly3/index.js'
import * as slice from '../geometries/slice/index.js'

const cache = new WeakMap()

/*
 * Measure a geometry using a given measure function.
 * Uses cached if available. Otherwise, compute bounding sphere and save to cache.
 *
 * @param {Geometry} geometry - the geometry to measure
 * @param {Function} measureFn - the function to measure the bounding sphere
 * @return {Array[]} the centroid and radius for the geometry
 */
const measureCached = (geometry, measureFn) => {
  let boundingSphere = cache.get(geometry)
  if (boundingSphere) return boundingSphere
  boundingSphere = measureFn(geometry)
  // if bounding sphere is undefined, default to [0,0,0] and 0
  if (boundingSphere.length === 0) {
    boundingSphere[0] = vec3.create()
    boundingSphere[1] = 0
  }
  cache.set(geometry, boundingSphere)
  return boundingSphere
}

/**
 * Measure the bounding sphere of the given 2D points.
 *
 * @param {Array<Vec2>} points - the 2D points to measure
 * @returns {BoundingSphere} the bounding sphere for the points
 */
const measureBoundingSphereOfPoints = (points) => {
  const centroid = vec3.create()
  let radius = 0

  if (points.length > 0) {
    // calculate the centroid of the geometry
    let cx = 0
    let cy = 0
    for (let i = 0; i < points.length; i++) {
      cx += points[i][0]
      cy += points[i][1]
    }
    const invCount = 1 / points.length
    cx *= invCount
    cy *= invCount
    centroid[0] = cx
    centroid[1] = cy

    // find the farthest point from the centroid
    for (let i = 0; i < points.length; i++) {
      const dx = cx - points[i][0]
      const dy = cy - points[i][1]
      const d2 = dx * dx + dy * dy
      if (d2 > radius) radius = d2
    }
    radius = Math.sqrt(radius)
  }

  return [centroid, radius]
}

/*
 * Measure the bounding sphere of the given 2D points.
 * @return {[[x, y, z], radius]} the bounding sphere for the points
 */
const measureBoundingSphereOfVertices = (vertices) => {
  const centroid = vec3.create()
  let radius = 0

  if (vertices.length > 0) {
    // calculate the centroid of the vertices
    let numVertices = 0
    vertices.forEach((vertex) => {
      vec3.add(centroid, centroid, vertex)
      numVertices++
    })
    vec3.scale(centroid, centroid, 1 / numVertices)

    // find the farthest vertex from the centroid
    vertices.forEach((vertex) => {
      radius = Math.max(radius, vec3.squaredDistance(centroid, vertex))
    })
    radius = Math.sqrt(radius)
  }

  return [centroid, radius]
}

/*
 * Measure the bounding sphere of the given (path2) geometry.
 * @return {[[x, y, z], radius]} the bounding sphere for the geometry
 */
const measureBoundingSphereOfPath2 = (geometry) => measureBoundingSphereOfPoints(path2.toPoints(geometry))

/*
 * Measure the bounding sphere of the given (geom2) geometry.
 * @return {[[x, y, z], radius]} the bounding sphere for the geometry
 */
const measureBoundingSphereOfGeom2 = (geometry) => measureBoundingSphereOfPoints(geom2.toPoints(geometry))

/*
 * Measure the bounding sphere of the given (geom3) geometry.
 * @return {[[x, y, z], radius]} the bounding sphere for the geometry
 */
const measureBoundingSphereOfGeom3 = (geometry) => {
  const centroid = vec3.create()
  let radius = 0

  const polygons = geom3.toPolygons(geometry)

  if (polygons.length > 0) {
    // calculate the centroid of the geometry
    let numVertices = 0
    polygons.forEach((polygon) => {
      poly3.toVertices(polygon).forEach((vertex) => {
        vec3.add(centroid, centroid, vertex)
        numVertices++
      })
    })
    vec3.scale(centroid, centroid, 1 / numVertices)

    // find the farthest vertex from the centroid
    polygons.forEach((polygon) => {
      poly3.toVertices(polygon).forEach((vertex) => {
        radius = Math.max(radius, vec3.squaredDistance(centroid, vertex))
      })
    })
    radius = Math.sqrt(radius)
  }

  return [centroid, radius]
}

/*
 * Measure the bounding sphere of the given (slice) geometry.
 * @return {[[x, y, z], radius]} the bounding sphere for the geometry
 */
const measureBoundingSphereOfPath3 = (geometry) => measureBoundingSphereOfVertices(path3.toVertices(geometry))

/*
 * Measure the bounding sphere of the given (slice) geometry.
 * @return {[[x, y, z], radius]} the bounding sphere for the geometry
 */
const measureBoundingSphereOfSlice = (geometry) => measureBoundingSphereOfVertices(slice.toVertices(geometry))

/**
 * Measure the (approximate) bounding sphere of the given geometries.
 * @see https://en.wikipedia.org/wiki/Bounding_sphere
 * @param {...Object} geometries - the geometries to measure
 * @return {Array} the bounding sphere for each geometry, i.e. [centroid, radius]
 * @alias module:modeling/measurements.measureBoundingSphere
 *
 * @example
 * let bounds = measureBoundingSphere(cube())
 */
export const measureBoundingSphere = (...geometries) => {
  geometries = flatten(geometries)

  const results = geometries.map((geometry) => {
    if (geom3.isA(geometry)) return measureCached(geometry, measureBoundingSphereOfGeom3)
    if (geom2.isA(geometry)) return measureCached(geometry, measureBoundingSphereOfGeom2)
    if (path2.isA(geometry)) return measureCached(geometry, measureBoundingSphereOfPath2)
    if (path3.isA(geometry)) return measureCached(geometry, measureBoundingSphereOfPath3)
    if (slice.isA(geometry)) return measureCached(geometry, measureBoundingSphereOfSlice)
    return [[0, 0, 0], 0]
  })
  return results.length === 1 ? results[0] : results
}
