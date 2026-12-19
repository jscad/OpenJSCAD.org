import * as geom3 from '../geometries/geom3/index.js'

import { polyhedron } from './polyhedron.js'
import { isGTE } from './commonChecks.js'

/**
 * Construct a geodesic sphere based on icosahedron symmetry.
 *
 * @param {Object} [options] - options for construction
 * @param {Number} [options.radius=1] - target radius of sphere
 * @param {Number} [options.frequency=6] - subdivision frequency per face, multiples of 6
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.geodesicSphere
 *
 * @example
 * let myshape = geodesicSphere({radius: 15, frequency: 18})
 */
export const geodesicSphere = (options = {}) => {
  let {
    radius = 1,
    frequency = 6
  } = options

  if (!isGTE(radius, 0)) throw new Error('radius must be positive')
  if (!isGTE(frequency, 6)) throw new Error('frequency must be six or more')

  if (radius === 0) return geom3.create()

  frequency = Math.floor(frequency / 6)

  // Unit icosahedron vertices (golden ratio)
  const t = (1 + Math.sqrt(5)) / 2
  const len = Math.hypot(1, t)
  const a = 1 / len
  const b = t / len

  // Coordinates of Icosahedron
  const ci = [
    [b, 0, -a], [b, 0, a], [-b, 0, a], [-b, 0, -a],
    [0, -a, b], [0, a, b], [0, a, -b], [0, -a, -b],
    [-a, -b, 0], [a, -b, 0], [a, b, 0], [-a, b, 0]
  ]

  // Triangles of Icosahedron (inward winding)
  const ti = [
    [0, 9, 1], [1, 10, 0], [6, 7, 0], [10, 6, 0],
    [7, 9, 0], [5, 1, 4], [4, 1, 9], [5, 10, 1],
    [2, 8, 3], [3, 11, 2], [2, 5, 4], [4, 8, 2],
    [2, 11, 5], [3, 7, 6], [6, 11, 3], [8, 7, 3],
    [9, 8, 4], [11, 10, 5], [10, 11, 6], [8, 9, 7]
  ]

  const vertices = []
  const faces = []
  const vertexMap = new Map()

  // Deduplicate shared edge/corner vertices on the unit sphere
  const SNAP = 1e5
  const STRIDE = 200003
  const addVertex = (p1, p2, p3, u, v, w) => {
    const [p1x, p1y, p1z] = p1
    const [p2x, p2y, p2z] = p2
    const [p3x, p3y, p3z] = p3

    // Project barycentric point onto unit sphere first (scale-invariant)
    let x = p1x * u + p2x * v + p3x * w
    let y = p1y * u + p2y * v + p3y * w
    let z = p1z * u + p2z * v + p3z * w
    const invLen = 1 / Math.hypot(x, y, z)
    x *= invLen
    y *= invLen
    z *= invLen

    // Quantized integer key on unit sphere [-1, 1] -> safe within 53-bit integer range
    const qx = Math.round((x + 1) * SNAP)
    const qy = Math.round((y + 1) * SNAP)
    const qz = Math.round((z + 1) * SNAP)
    const key = (qx * STRIDE + qy) * STRIDE + qz

    let idx = vertexMap.get(key)
    if (idx === undefined) {
      idx = vertices.length
      vertices.push([x * radius, y * radius, z * radius])
      vertexMap.set(key, idx)
    }
    return idx
  }

  // Subdivide each of the 20 base icosahedron faces into frequency^2 triangles.
  // Vertices are generated on a triangular barycentric grid (u + v + w = frequency)
  // from p1-p2 (row i = 0) up to apex p3 (row i = frequency), then stitched into
  // upward and downward-pointing triangles preserving inward winding.
  for (let f = 0; f < ti.length; f++) {
    const [i1, i2, i3] = ti[f]
    const p1 = ci[i1]
    const p2 = ci[i2]
    const p3 = ci[i3]

    // Subdivide triangle into a grid of vertex indices
    const grid = []
    for (let i = 0; i <= frequency; i++) {
      const row = []
      for (let j = 0; j <= frequency - i; j++) {
        row.push(addVertex(p1, p2, p3, frequency - i - j, j, i))
      }
      grid.push(row)
    }

    // Connect grid vertices into triangles
    for (let i = 0; i < frequency; i++) {
      for (let j = 0; j < frequency - i; j++) {
        faces.push([grid[i][j], grid[i][j + 1], grid[i + 1][j]])
        if (j < frequency - i - 1) {
          faces.push([grid[i][j + 1], grid[i + 1][j + 1], grid[i + 1][j]])
        }
      }
    }
  }

  return polyhedron({ points: vertices, faces: faces, orientation: 'inward' })
}

