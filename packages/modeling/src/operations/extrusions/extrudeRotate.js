import { EPS, NEPS, TAU } from '../../maths/constants.js'
import * as mat4 from '../../maths/mat4/index.js'
import * as vec3 from '../../maths/vec3/index.js'

import { measureMetrics } from '../../measurements/measureMetrics.js'

import { mirrorX } from '../transforms/mirror.js'

import * as geom2 from '../../geometries/geom2/index.js'
import * as geom3 from '../../geometries/geom3/index.js'
import * as slice from '../../geometries/slice/index.js'

import { extrudeFromSlices } from './extrudeFromSlices.js'

/*
 * Computes the right-handed orthonormal basis vectors { ux, uy, uz } for rotating
 * a 2D XY profile around `normAxis`, preserving backwards compatibility with Z-axis
 * rotation (where 2D +X maps radially outward and 2D +Y maps along `normAxis`).
 */
const createAxisBasis = (normAxis) => {
  const [ax, ay, az] = normAxis

  // Aligned with +Z: exact match for mat4.fromXRotation(TAU / 4)
  if (az > 1 - NEPS) {
    /** @type {Vec3} */
    const ux = [1.0, 0.0, 0.0]
    /** @type {Vec3} */
    const uy = [0.0, 0.0, 1.0]
    return { ux, uy, uz: vec3.cross(vec3.create(), ux, uy) }
  }

  // Anti-parallel to +Z (-Z): 180-degree flip around X to avoid 1 / (1 + az) singularity
  if (az < -1 + NEPS) {
    /** @type {Vec3} */
    const ux = [1.0, 0.0, 0.0]
    /** @type {Vec3} */
    const uy = [0.0, 0.0, -1.0]
    return { ux, uy, uz: vec3.cross(vec3.create(), ux, uy) }
  }

  // General case: shortest-arc rotation from [0.0, 0.0, 1.0] to [ax, ay, az] applied to the
  // tilted base frame, where k = 1 / (1 + cos(theta)) = 1 / (1 + az)
  const k = 1 / (1 + az)
  /** @type {Vec3} */
  const ux = [1 - k * ax * ax, -k * ax * ay, -ax]
  /** @type {Vec3} */
  const uy = [ax, ay, az]
  return { ux, uy, uz: vec3.cross(vec3.create(), ux, uy) }
}

/*
 * Clips a closed 2D outline against the x >= 0 (keepPositive = true) or x <= 0
 * (keepPositive = false) half-plane using Sutherland-Hodgman polygon clipping.
 */
const clipOutlineToHalfPlane = (outline, keepPositive, epsilon) => {
  const len = outline.length
  if (len === 0) return []

  const isInside = (p) => (keepPositive ? p[0] >= -epsilon : p[0] <= epsilon)
  const intersectYAxis = (p1, p2) => {
    const dx = p2[0] - p1[0]
    if (Math.abs(dx) <= epsilon) return [0, p1[1] + 0]
    const t = -p1[0] / dx
    return [0, p1[1] + t * (p2[1] - p1[1]) + 0]
  }

  const clipped = []
  for (let i = 0; i < len; i++) {
    const curr = outline[i]
    const prev = outline[(i - 1 + len) % len]
    const currIn = isInside(curr)
    const prevIn = isInside(prev)

    if (currIn !== prevIn) {
      clipped.push(intersectYAxis(prev, curr))
    }
    if (currIn) {
      // Snap points within epsilon of x = 0 cleanly onto x = 0
      clipped.push(Math.abs(curr[0]) <= epsilon ? [0, curr[1] + 0] : [curr[0] + 0, curr[1] + 0])
    }
  }

  // Remove consecutive duplicate vertices that can arise when a vertex lies on x = 0
  const deduped = []
  for (let i = 0; i < clipped.length; i++) {
    const p = clipped[i]
    const next = clipped[(i + 1) % clipped.length]
    if (Math.abs(p[0] - next[0]) > epsilon || Math.abs(p[1] - next[1]) > epsilon) {
      deduped.push(p)
    }
  }

  return deduped.length >= 3 ? deduped : []
}

/*
 * Performs the validated 2D rotational extrusion calculation without throwing.
 */
const extrudeRotateGeom2 = (normAxis, segments, startAngle, angle, overflow, geometry) => {
  startAngle = Math.abs(startAngle) > TAU ? startAngle % TAU : startAngle
  angle = Math.abs(angle) > TAU ? angle % TAU : angle

  let endAngle = startAngle + angle
  endAngle = Math.abs(endAngle) > TAU ? endAngle % TAU : endAngle

  if (endAngle < startAngle) {
    const x = startAngle
    startAngle = endAngle
    endAngle = x
  }
  let totalRotation = endAngle - startAngle
  if (totalRotation <= 0.0) totalRotation = TAU

  if (Math.abs(totalRotation) < TAU) {
    // adjust the segments to achieve the total rotation requested
    const anglePerSegment = TAU / segments
    segments = Math.floor(Math.abs(totalRotation) / anglePerSegment)
    if (Math.abs(totalRotation) > (segments * anglePerSegment)) segments++
  }

  // convert geometry to an array of sides, easier to deal with
  const shapeSides = geom2.toSides(geometry)
  if (shapeSides.length === 0) return geom3.create()

  const { epsilon, minX, maxX } = measureMetrics(geometry)
  let sliceGeometry = geometry

  // determine if the extrusion straddles the Y axis (both x < 0 and x > 0)
  const arePointsWithNegAndPosX = minX < -epsilon && maxX > epsilon

  if (arePointsWithNegAndPosX && overflow === 'cap') {
    const pointsWithNegativeX = shapeSides.filter((s) => (s[0][0] < -epsilon))
    const pointsWithPositiveX = shapeSides.filter((s) => (s[0][0] > epsilon))
    const keepPositive = pointsWithPositiveX.length >= pointsWithNegativeX.length

    const clippedOutlines = geom2.toOutlines(geometry)
      .map((outline) => clipOutlineToHalfPlane(outline, keepPositive, epsilon))
      .filter((outline) => outline.length >= 3)

    if (clippedOutlines.length === 0) return geom3.create()
    sliceGeometry = geom2.create(clippedOutlines)
    if (!keepPositive) {
      sliceGeometry = mirrorX(sliceGeometry)
    }
  } else if (maxX <= epsilon && minX < -epsilon) {
    // all points are negative
    sliceGeometry = mirrorX(sliceGeometry) // mirror to positive
    startAngle += TAU / 2 // and adjust start angle as well
  }

  const rotationPerSlice = totalRotation / segments
  const isFullRotation = Math.abs(totalRotation - TAU) < NEPS
  const isCapped = !isFullRotation
  let baseSlice = slice.fromOutlines(geom2.toOutlines(sliceGeometry))
  baseSlice = slice.reverse(baseSlice)

  // Precompute exact 3D axial positions for any 2D vertices lying on x = 0 so
  // floating-point rotation rounding never splits pole vertices across slices
  const [ax, ay, az] = normAxis
  const pinnedContours = baseSlice.contours.map((contour) =>
    contour.map((v) =>
      Math.abs(v[0]) <= epsilon
        ? /** @type {Vec3} */ ([ax * v[1] + 0, ay * v[1] + 0, az * v[1] + 0])
        : null
    )
  )

  const matrix = mat4.create()
  const { ux, uy, uz } = createAxisBasis(normAxis)
  const createSlice = (progress, index, base) => {
    let rotation = rotationPerSlice * index + startAngle
    // fix rounding error when rotating TAU radians
    if (isFullRotation && index === segments) {
      rotation = startAngle
    }
    const c = Math.cos(rotation)
    const s = Math.sin(rotation)
    // Rotate radial direction ux CCW around uy (= normAxis) by `rotation`
    matrix[0] = c * ux[0] - s * uz[0] + 0
    matrix[1] = c * ux[1] - s * uz[1] + 0
    matrix[2] = c * ux[2] - s * uz[2] + 0
    matrix[4] = uy[0] + 0
    matrix[5] = uy[1] + 0
    matrix[6] = uy[2] + 0
    matrix[8] = s * ux[0] + c * uz[0] + 0
    matrix[9] = s * ux[1] + c * uz[1] + 0
    matrix[10] = s * ux[2] + c * uz[2] + 0

    const transformed = slice.transform(matrix, base)
    for (let cIdx = 0; cIdx < pinnedContours.length; cIdx++) {
      const pinnedVertices = pinnedContours[cIdx]
      const contour = transformed.contours[cIdx]
      for (let i = 0; i < pinnedVertices.length; i++) {
        if (pinnedVertices[i] !== null) {
          contour[i] = pinnedVertices[i]
        }
      }
    }
    return transformed
  }

  const sliceOptions = {
    numberOfSlices: segments + 1,
    capStart: isCapped,
    capEnd: isCapped,
    close: !isCapped,
    callback: createSlice
  }
  const output = extrudeFromSlices(sliceOptions, baseSlice)
  if (geometry.color) output.color = geometry.color
  return output
}

/**
 * Rotate extrude the given geometry using the given options.
 *
 * @param {Object} options - options for extrusion
 * @param {Vec3} [options.axis=[0.0, 0.0, 1.0]] - axis of rotation (3D vector from the origin)
 * @param {number} [options.angle=TAU] - angle of the extrusion (RADIANS)
 * @param {number} [options.startAngle=0] - start angle of the extrusion (RADIANS)
 * @param {'cap'} [options.overflow='cap'] - what to do with points outside of bounds (+ / - x) :
 * defaults to capping those points to 0 (only supported behaviour for now)
 * @param {number} [options.segments=12] - number of segments of the extrusion
 * @param {Geom2} geometry - the 2D geometry to extrude
 * @returns {Geom3} the extruded geometry
 * @alias module:modeling/extrusions.extrudeRotate
 *
 * @example
 * const myshape = extrudeRotate({segments: 8, angle: TAU / 2}, circle({size: 3, center: [4.0, 0.0]}))
 */
export const extrudeRotate = (options, geometry) => {
  const defaults = {
    axis: [0.0, 0.0, 1.0],
    segments: 12,
    startAngle: 0,
    angle: TAU,
    overflow: 'cap'
  }
  const { axis, segments, startAngle, angle, overflow } = Object.assign({}, defaults, options)

  if (segments < 3) throw new Error('segments must be greater then 3')
  if (!Array.isArray(axis) || axis.length < 3 || vec3.length(axis) <= EPS) {
    throw new Error('axis must be a valid 3D vector')
  }

  const normAxis = vec3.normalize(vec3.create(), axis)
  return extrudeRotateGeom2(normAxis, segments, startAngle, angle, overflow, geometry)
}
