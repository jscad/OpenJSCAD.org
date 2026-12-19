import * as vec2 from '../../maths/vec2/index.js'

import * as geom2 from '../../geometries/geom2/index.js'
import * as path2 from '../../geometries/path2/index.js'

import { measureAggregateMetrics } from '../../measurements/measureAggregateMetrics.js'

/*
 * Return the unique vertices of 2D geometries (geom2, path2)
 */
export const toUniquePoints = (geometries) => {
  if (geometries.length === 0) return []

  const metrics = measureAggregateMetrics(geometries)
  const found = new Set()
  const uniquePoints = []

  for (let i = 0; i < geometries.length; i++) {
    const geometry = geometries[i]
    let points
    if (geom2.isA(geometry)) {
      points = geom2.toPoints(geometry)
    } else if (path2.isA(geometry)) {
      points = path2.toPoints(geometry)
    } else {
      continue
    }

    for (let j = 0; j < points.length; j++) {
      const point = points[j]
      const key = vec2.hash(point, metrics)
      if (!found.has(key)) {
        found.add(key)
        uniquePoints.push(point)
      }
    }
  }

  return uniquePoints
}
