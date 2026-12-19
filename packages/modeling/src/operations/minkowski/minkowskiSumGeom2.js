import * as mat4 from '../../maths/mat4/index.js'
import { cross2D } from '../../maths/utils/cross2D.js'

import * as geom2 from '../../geometries/geom2/index.js'

import { unionGeom2 } from '../booleans/unionGeom2.js'
import { hullGeom2 } from '../hulls/hullGeom2.js'

const EPS = 1e-10

/*
 * Checks whether a geom2 consists of a single convex polygon.
 * @param {Array<Array<Array<number>>>} outlines - outlines of the 2D geometry
 * @return {boolean} true if single convex outline
 */
const isConvexOutlines = (outlines) => {
  if (outlines.length !== 1) return false
  const pts = outlines[0]
  const len = pts.length
  if (len < 3) return false

  for (let i = 0; i < len; i++) {
    const prev = pts[(i - 1 + len) % len]
    const curr = pts[i]
    const next = pts[(i + 1) % len]
    if (cross2D(prev, curr, next) < -1e-10) {
      return false
    }
  }
  return true
}

/*
 * Decomposes arbitrary 2D outlines (including concavities, holes, and disjoint islands)
 * into convex trapezoids/triangles using horizontal sweep-line trapezoidal decomposition
 * (cf. Preparata & Shamos, Computational Geometry).
 *
 * Slices the geometry into horizontal slabs at each unique vertex Y-coordinate and pairs
 * active left/right boundary edges via the even-odd parity rule.
 *
 * @param {Array<Array<Array<number>>>} outlines - outlines of the 2D geometry
 * @return {Array<Array<Array<number>>>} array of convex polygons (each CCW array of [x, y])
 */
const decomposeToConvex = (outlines) => {
  const ys = []
  const edges = []

  for (const outline of outlines) {
    const len = outline.length
    if (len < 3) continue
    for (let i = 0; i < len; i++) {
      const p1 = outline[i]
      const p2 = outline[(i + 1) % len]
      ys.push(p1[1])
      if (Math.abs(p1[1] - p2[1]) > EPS) {
        edges.push(p1[1] < p2[1] ? [p1, p2] : [p2, p1])
      }
    }
  }

  ys.sort((a, b) => a - b)
  const uniqueYs = []
  for (const y of ys) {
    if (uniqueYs.length === 0 || y - uniqueYs[uniqueYs.length - 1] > EPS) {
      uniqueYs.push(y)
    }
  }

  const convexPieces = []

  for (let i = 0; i < uniqueYs.length - 1; i++) {
    const y0 = uniqueYs[i]
    const y1 = uniqueYs[i + 1]
    const yMid = (y0 + y1) / 2

    const active = []
    for (const [p1, p2] of edges) {
      if (p1[1] <= yMid && p2[1] >= yMid) {
        const dy = p2[1] - p1[1]
        const x0 = p1[0] + ((y0 - p1[1]) / dy) * (p2[0] - p1[0])
        const x1 = p1[0] + ((y1 - p1[1]) / dy) * (p2[0] - p1[0])
        const xMid = (x0 + x1) / 2
        active.push({ x0, x1, xMid })
      }
    }

    active.sort((a, b) => a.xMid - b.xMid)

    for (let j = 0; j + 1 < active.length; j += 2) {
      const left = active[j]
      const right = active[j + 1]
      const poly = [[left.x0, y0]]

      if (Math.abs(right.x0 - left.x0) > EPS) {
        poly.push([right.x0, y0])
      }
      poly.push([right.x1, y1])
      if (Math.abs(right.x1 - left.x1) > EPS) {
        poly.push([left.x1, y1])
      }

      if (poly.length >= 3) {
        convexPieces.push(poly)
      }
    }
  }

  return convexPieces
}

/*
 * Sweeps a single convex polygon over any geom2 (convex, concave, or with holes).
 * @param {geom2} baseShape - the base 2D geometry
 * @param {Array<Array<number>>} convexPoints - vertices of the convex brush polygon
 * @return {geom2} the resulting 2D geometry
 */
const minkowskiWithConvexBrush = (baseShape, convexPoints) => {
  const outlinesA = geom2.toOutlines(baseShape)
  const pieces = []

  for (const outline of outlinesA) {
    const len = outline.length
    for (let i = 0; i < len; i++) {
      const p1 = outline[i]
      const p2 = outline[(i + 1) % len]

      const sweptPoints = []
      for (const pb of convexPoints) {
        sweptPoints.push([p1[0] + pb[0], p1[1] + pb[1]])
        sweptPoints.push([p2[0] + pb[0], p2[1] + pb[1]])
      }

      pieces.push(hullGeom2([geom2.fromPoints(sweptPoints)]))
    }
  }

  const matrix = mat4.create()
  const baseCopies = convexPoints.map((pb) => geom2.transform(mat4.fromTranslation(matrix, [pb[0], pb[1], 0]), baseShape))

  return unionGeom2([...baseCopies, ...pieces])
}

/*
 * Computes the 2D Minkowski sum of the given geometries (A ⊕ B)
 * including convex and concave geometries with holes.
 *
 * @param {Array} geometries - list of geometries
 * @return {Geom2} the resulting 2D geometry
 */
export const minkowskiSumGeom2 = (geometries) => {
  const [shapeA, shapeB] = geometries

  const outlinesA = geom2.toOutlines(shapeA)
  const outlinesB = geom2.toOutlines(shapeB)

  if (outlinesA.length === 0 || outlinesB.length === 0) {
    return geom2.create()
  }

  // Fast path 1: shapeB is convex (handles 99% of standard brush operations)
  if (isConvexOutlines(outlinesB)) {
    return minkowskiWithConvexBrush(shapeA, outlinesB[0])
  }

  // Fast path 2: shapeB is concave, but shapeA is convex (exploit A ⊕ B = B ⊕ A)
  if (isConvexOutlines(outlinesA)) {
    return minkowskiWithConvexBrush(shapeB, outlinesA[0])
  }

  // General path: both shapeA and shapeB are concave or multi-outline
  // Decompose shapeB into convex triangles and union the sweep of each triangle over shapeA
  const trisB = decomposeToConvex(outlinesB)
  const partialSums = trisB.map((tri) => minkowskiWithConvexBrush(shapeA, tri))
  return unionGeom2(partialSums)
}
