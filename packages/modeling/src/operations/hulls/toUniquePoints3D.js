import * as vec3 from '../../maths/vec3/index.js'

import * as geom3 from '../../geometries/geom3/index.js'
import * as path3 from '../../geometries/path3/index.js'
import * as slice from '../../geometries/slice/index.js'

import { measureAggregateMetrics } from '../../measurements/measureAggregateMetrics.js'

/*
 * Return the unique vertices of 3D geometries (geom3, path3)
 */
export const toUniquePoints = (geometries) => {
  if (geometries.length === 0) return []

  const metrics = measureAggregateMetrics(geometries)
  const found = new Set()
  const uniquePoints = []

  for (let i = 0; i < geometries.length; i++) {
    const geometry = geometries[i]
    if (geom3.isA(geometry)) {
      const polygons = geom3.toVertices(geometry)
      for (let j = 0; j < polygons.length; j++) {
        const vertices = polygons[j]
        for (let k = 0; k < vertices.length; k++) {
          const point = vertices[k]
          const key = vec3.hash(point, metrics)
          if (!found.has(key)) {
            found.add(key)
            uniquePoints.push(point)
          }
        }
      }
    } else if (path3.isA(geometry)) {
      const vertices = path3.toVertices(geometry)
      for (let j = 0; j < vertices.length; j++) {
        const point = vertices[j]
        const key = vec3.hash(point, metrics)
        if (!found.has(key)) {
          found.add(key)
          uniquePoints.push(point)
        }
      }
    } else if (slice.isA(geometry)) {
      const contours = geometry.contours
      for (let c = 0; c < contours; c += 1) {
        const contour = contours[c]
        for (let i = 0; i < contour.length; i += 1) {
          const point = contour[i]
          const key = vec3.hash(point, metrics)
          if (!found.has(key)) {
            found.add(key)
            uniquePoints.push(point)
          }
        }
      }
    }
  }

  return uniquePoints
}
