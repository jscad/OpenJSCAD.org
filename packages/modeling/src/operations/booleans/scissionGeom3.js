import * as vec3 from '../../maths/vec3/index.js'

import * as geom3 from '../../geometries/geom3/index.js'

import { measureMetrics } from '../../measurements/measureMetrics.js'

// Find a polygon's component, halving the path to the root as we go.
const find = (parents, index) => {
  while (parents[index] !== index) {
    parents[index] = parents[parents[index]]
    index = parents[index]
  }
  return index
}

const join = (parents, ranks, a, b) => {
  const rootA = find(parents, a)
  const rootB = find(parents, b)
  if (rootA === rootB) return

  if (ranks[rootA] < ranks[rootB]) {
    parents[rootA] = rootB
  } else {
    parents[rootB] = rootA
    if (ranks[rootA] === ranks[rootB]) ranks[rootA]++
  }
}

export const scissionGeom3 = (geometry) => {
  const metrics = measureMetrics(geometry)
  const polygons = geom3.toPolygons(geometry)
  const parents = new Uint32Array(polygons.length)
  const ranks = new Uint8Array(polygons.length)

  // Joining each face to the first one at a vertex connects them all.
  const firstPolygon = new Map()
  polygons.forEach((polygon, index) => {
    parents[index] = index
    for (const vertex of polygon.vertices) {
      const key = vec3.hash(vertex, metrics)
      const first = firstPolygon.get(key)
      if (first === undefined) {
        firstPolygon.set(key, index)
      } else {
        join(parents, ranks, first, index)
      }
    }
  })
  firstPolygon.clear()

  // Input order determines both the order of pieces and the polygons within each.
  const groups = new Map()
  polygons.forEach((polygon, index) => {
    const root = find(parents, index)
    const group = groups.get(root)
    if (group === undefined) {
      groups.set(root, [polygon])
    } else {
      group.push(polygon)
    }
  })

  return Array.from(groups.values(), geom3.create)
}
