import { EPS } from '../../maths/constants.js'
import { cross2D } from '../../maths/utils/cross2D.js'

import * as geom2 from '../../geometries/geom2/index.js'

const AREA_EPS = EPS * EPS

/*
 * Computes 2x the signed area of a closed 2D outline.
 * > 0: Counter-clockwise (solid outer boundary)
 * < 0: Clockwise (hole boundary)
 * @param {Array<Array<number>>} outline - closed 2D outline
 * @return {number} 2x signed area
 */
const signedArea2 = (outline) => {
  let area = 0
  const len = outline.length
  for (let i = 0; i < len; i++) {
    const p1 = outline[i]
    const p2 = outline[(i + 1) % len]
    area += p1[0] * p2[1] - p2[0] * p1[1]
  }
  return area
}

/*
 * Finds a point guaranteed to lie strictly inside a closed polygon outline,
 * avoiding boundary/vertex ambiguities when outlines touch at shared vertices.
 * @param {Array<Array<number>>} outline - closed 2D outline (CCW or CW)
 * @return {Array<number>} [x, y] strictly interior point
 */
const getInteriorPoint = (outline) => {
  // Remove collinear vertices so ear-clipping never fails on straight edges
  const cleaned = []
  const rawLen = outline.length
  for (let i = 0; i < rawLen; i++) {
    const prev = outline[(i - 1 + rawLen) % rawLen]
    const curr = outline[i]
    const next = outline[(i + 1) % rawLen]
    if (Math.abs(cross2D(prev, curr, next)) > AREA_EPS) {
      cleaned.push(curr)
    }
  }

  const len = cleaned.length
  if (len < 3) return outline[0]
  if (len === 3) {
    return [
      (cleaned[0][0] + cleaned[1][0] + cleaned[2][0]) / 3,
      (cleaned[0][1] + cleaned[1][1] + cleaned[2][1]) / 3
    ]
  }

  // Ensure CCW orientation for consistent left-of-edge checks
  const pts = signedArea2(cleaned) >= 0 ? cleaned : [...cleaned].reverse()
  const pointInTri = (p, a, b, c) =>
    cross2D(a, b, p) >= 0 && cross2D(b, c, p) >= 0 && cross2D(c, a, p) >= 0

  for (let i = 0; i < len; i++) {
    const prev = pts[(i - 1 + len) % len]
    const curr = pts[i]
    const next = pts[(i + 1) % len]

    if (cross2D(prev, curr, next) <= 0) continue

    let emptyEar = true
    for (let j = 0; j < len; j++) {
      if (j === (i - 1 + len) % len || j === i || j === (i + 1) % len) continue
      if (pointInTri(pts[j], prev, curr, next)) {
        emptyEar = false
        break
      }
    }

    if (emptyEar) {
      return [
        (prev[0] + curr[0] + next[0]) / 3,
        (prev[1] + curr[1] + next[1]) / 3
      ]
    }
  }

  return cleaned[0]
}

/*
 * Ray-casting point-in-polygon test.
 * @param {Array<number>} point - [x, y] test point
 * @param {Array<Array<number>>} polygon - closed 2D outline
 * @return {boolean} true if point is inside polygon
 */
const isPointInOutline = (point, polygon) => {
  const x = point[0]
  const y = point[1]
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0]
    const yi = polygon[i][1]
    const xj = polygon[j][0]
    const yj = polygon[j][1]

    const intersect = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
    if (intersect) inside = !inside
  }
  return inside
}

/*
 * Splits a 2D geometry into an array of disconnected 2D geometries,
 * keeping interior holes grouped with their enclosing outer solid.
 * @param {geom2} geometry - the 2D geometry to split
 * @return {Array<geom2>} array of separate 2D geometries
 * @alias module:modeling/booleans.scissionGeom2
 * @example
 * let parts = scissionGeom2(myshape)
 */
export const scissionGeom2 = (geometry) => {
  const outlines = geom2.toOutlines(geometry)
  if (outlines.length === 0) return []

  const outers = []
  const holes = []

  for (const outline of outlines) {
    if (outline.length < 3) continue
    const area2 = signedArea2(outline)
    if (area2 > AREA_EPS) {
      outers.push({ outline, area2, group: [outline] })
    } else if (area2 < -AREA_EPS) {
      holes.push({ outline, area2: -area2 })
    }
  }

  if (outers.length === 0) return []

  // Fast path: single solid island (all holes must belong to it)
  if (outers.length === 1) {
    const result = geom2.create([outers[0].outline, ...holes.map((h) => h.outline)])
    return [result]
  }

  // Assign each hole to the smallest enclosing outer solid
  for (const hole of holes) {
    const probe = getInteriorPoint(hole.outline)
    let bestOuter = null
    let minArea = Infinity

    for (const candidate of outers) {
      if (candidate.area2 > hole.area2 && candidate.area2 < minArea && isPointInOutline(probe, candidate.outline)) {
        minArea = candidate.area2
        bestOuter = candidate
      }
    }

    if (bestOuter) {
      bestOuter.group.push(hole.outline)
    }
  }

  return outers.map(({ group }) => geom2.create(group))
}
