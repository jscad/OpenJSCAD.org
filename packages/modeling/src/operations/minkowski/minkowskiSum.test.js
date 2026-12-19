import test from 'ava'

import { geom2, geom3 } from '../../geometries/index.js'
import { cuboid, sphere, torus, circle, rectangle } from '../../primitives/index.js'
import { subtract } from '../booleans/index.js'
import { measureArea, measureBoundingBox } from '../../measurements/index.js'
import { union } from '../booleans/index.js'

import { minkowskiSum } from './index.js'

test('minkowskiSum: throws for non-geom3 inputs', (t) => {
  t.throws(() => minkowskiSum('invalid', cuboid()), { message: 'minkowski unsupported geometry type' })
  t.throws(() => minkowskiSum(cuboid(), 'invalid'), { message: 'minkowski arguments must be the same geometry type' })
})

test('minkowskiSum: throws for wrong number of geometries', (t) => {
  t.throws(() => minkowskiSum(cuboid()), { message: /exactly two/ })
  t.throws(() => minkowskiSum(cuboid(), cuboid(), cuboid()), { message: /exactly two/ })
})

test('minkowskiSum: cube + cube produces correct bounds', (t) => {
  // Cube1: size 10 (±5 from origin)
  // Cube2: size 4 (±2 from origin)
  // Minkowski sum should be size 14 (±7 from origin)
  const cube1 = cuboid({ size: [10, 10, 10] })
  const cube2 = cuboid({ size: [4, 4, 4] })

  const result = minkowskiSum(cube1, cube2)

  t.notThrows(() => geom3.validate(result))

  const bounds = measureBoundingBox(result)
  // Allow small tolerance for floating point
  t.true(Math.abs(bounds[0][0] - (-7)) < 0.001)
  t.true(Math.abs(bounds[0][1] - (-7)) < 0.001)
  t.true(Math.abs(bounds[0][2] - (-7)) < 0.001)
  t.true(Math.abs(bounds[1][0] - 7) < 0.001)
  t.true(Math.abs(bounds[1][1] - 7) < 0.001)
  t.true(Math.abs(bounds[1][2] - 7) < 0.001)
})

test('minkowskiSum: cube + sphere produces correct bounds', (t) => {
  // Cube: size 10 (±5 from origin)
  // Sphere: radius 2
  // Minkowski sum should be ±7 from origin
  const cube = cuboid({ size: [10, 10, 10] })
  const sph = sphere({ radius: 2, segments: 16 })

  const result = minkowskiSum(cube, sph)

  t.notThrows(() => geom3.validate(result))

  const bounds = measureBoundingBox(result)
  // Allow small tolerance
  t.true(Math.abs(bounds[0][0] - (-7)) < 0.1)
  t.true(Math.abs(bounds[1][0] - 7) < 0.1)
})

test('minkowskiSum: sphere + sphere produces correct bounds', (t) => {
  // Sphere1: radius 3
  // Sphere2: radius 2
  // Minkowski sum should be a sphere-like shape with radius ~5
  const sph1 = sphere({ radius: 3, segments: 16 })
  const sph2 = sphere({ radius: 2, segments: 16 })

  const result = minkowskiSum(sph1, sph2)

  t.notThrows(() => geom3.validate(result))

  const bounds = measureBoundingBox(result)
  // Should be approximately ±5
  t.true(Math.abs(bounds[0][0] - (-5)) < 0.2)
  t.true(Math.abs(bounds[1][0] - 5) < 0.2)
})

test('minkowskiSum: empty geometry returns empty', (t) => {
  const empty = geom3.create()
  const cube = cuboid({ size: [10, 10, 10] })

  const result = minkowskiSum(empty, cube)

  t.notThrows(() => geom3.validate(result))
  t.is(geom3.toPolygons(result).length, 0)
})

test('minkowskiSum: result is convex', (t) => {
  const cube = cuboid({ size: [10, 10, 10] })
  const sph = sphere({ radius: 2, segments: 12 })

  const result = minkowskiSum(cube, sph)

  t.notThrows(() => geom3.validate(result))
  t.true(geom3.isConvex(result))
})

// Non-convex tests

test('minkowskiSum: non-convex + convex produces valid geometry', (t) => {
  // Create L-shaped non-convex geometry
  const big = cuboid({ size: [10, 10, 10] })
  const corner = cuboid({ size: [6, 6, 12], center: [3, 3, 0] })
  const lShape = subtract(big, corner)

  t.false(geom3.isConvex(lShape))

  const sph = sphere({ radius: 1, segments: 8 })

  const result = minkowskiSum(lShape, sph)

  t.true(geom3.toPolygons(result).length > 0)
  t.true(geom3.isA(result))
})

test('minkowskiSum: non-convex + convex produces correct bounds', (t) => {
  // Cube with hole through it
  const cube = cuboid({ size: [10, 10, 10] })
  const hole = cuboid({ size: [4, 4, 20] })
  const cubeWithHole = subtract(cube, hole)

  t.false(geom3.isConvex(cubeWithHole))

  // Offset by sphere of radius 1
  const sph = sphere({ radius: 1, segments: 8 })
  const result = minkowskiSum(cubeWithHole, sph)

  t.true(geom3.isA(result))

  const bounds = measureBoundingBox(result)

  // Original cube is ±5, plus sphere radius 1 = ±6
  t.true(Math.abs(bounds[0][0] - (-6)) < 0.2)
  t.true(Math.abs(bounds[1][0] - 6) < 0.2)
})

test('minkowskiSum: convex + non-convex swaps operands', (t) => {
  // Minkowski sum is commutative, so A⊕B = B⊕A
  const cube = cuboid({ size: [10, 10, 10] })
  const hole = cuboid({ size: [4, 4, 20] })
  const cubeWithHole = subtract(cube, hole)

  const sph = sphere({ radius: 1, segments: 8 })

  // convex + non-convex should work (swaps internally)
  const result = minkowskiSum(sph, cubeWithHole)

  t.true(geom3.isA(result))
  t.true(geom3.toPolygons(result).length > 0)
})

test('minkowskiSum: throws for two non-convex geometries', (t) => {
  const cube1 = cuboid({ size: [10, 10, 10] })
  const hole1 = cuboid({ size: [4, 4, 20] })
  const nonConvex1 = subtract(cube1, hole1)

  const cube2 = cuboid({ size: [8, 8, 8] })
  const hole2 = cuboid({ size: [3, 3, 16] })
  const nonConvex2 = subtract(cube2, hole2)

  t.throws(() => minkowskiSum(nonConvex1, nonConvex2), { message: /two non-convex/ })
})

test('minkowskiSum: torus + sphere preserves hole (face-local apex)', (t) => {
  // Torus with innerRadius=3 (tube radius) and outerRadius=8 (distance to tube center)
  // At z=0, the torus extends from radius 5 to 11 (8-3 to 8+3)
  // Adding sphere of radius 1 should give 4 to 12
  const torusShape = torus({
    innerRadius: 3,
    outerRadius: 8,
    innerSegments: 16,
    outerSegments: 24
  })

  const sph = sphere({ radius: 1, segments: 8 })

  t.false(geom3.isConvex(torusShape))

  const result = minkowskiSum(torusShape, sph)

  t.true(geom3.isA(result))
  t.true(geom3.toPolygons(result).length > 0)

  // Check that the hole is preserved by examining vertices at z≈0
  const polygons = geom3.toPolygons(result)
  let minRadius = Infinity

  for (const poly of polygons) {
    for (const v of poly.vertices) {
      if (Math.abs(v[2]) < 0.5) {
        const r = Math.sqrt(v[0] * v[0] + v[1] * v[1])
        if (r < minRadius) minRadius = r
      }
    }
  }

  // With face-local apex, hole should be preserved
  // Inner radius should be around 4 (8-3-1 = 4)
  // If centroid-based (buggy), hole would be filled and minRadius would be ~0
  t.true(minRadius > 3, `hole should be preserved, got minRadius=${minRadius}`)
})

test('minkowskiSum: empty 2D geometries', (t) => {
  const empty = geom2.create()
  const rect = rectangle({ size: [10, 10] })

  t.deepEqual(geom2.toOutlines(minkowskiSum(empty, empty)), [])
  t.deepEqual(geom2.toOutlines(minkowskiSum(rect, empty)), [])
  t.deepEqual(geom2.toOutlines(minkowskiSum(empty, rect)), [])
})

test('minkowskiSum: two centered rectangles (exact size and area addition)', (t) => {
  // [10 x 6] ⊕ [4 x 2] => [14 x 8], area = 112
  const a = rectangle({ size: [10, 6] })
  const b = rectangle({ size: [4, 2] })
  const obs = minkowskiSum(a, b)

  t.notThrows(() => geom2.validate(obs))
  t.is(measureArea(obs), 112)

  const [min, max] = measureBoundingBox(obs)
  t.is(min[0], -7)
  t.is(min[1], -4)
  t.is(max[0], 7)
  t.is(max[1], 4)
})

test('minkowskiSum: offset brush translates the resulting sum', (t) => {
  // [10 x 10] centered at [0, 0] ⊕ [2 x 2] centered at [5, 10]
  // => [12 x 12] centered at, bounds [-1, 4] to [11, 16]
  const a = rectangle({ size: [10, 10] })
  const b = rectangle({ size: [2, 2], center: [5, 10] })
  const obs = minkowskiSum(a, b)

  t.notThrows(() => geom2.validate(obs))
  t.is(measureArea(obs), 144)

  const [min, max] = measureBoundingBox(obs)
  t.is(min[0], -1)
  t.is(min[1], 4)
  t.is(max[0], 11)
  t.is(max[1], 16)
})

test('minkowskiSum: rectangle and circle (rounded corners)', (t) => {
  // [10 x 10] ⊕ circle(r=2) => area = 10*10 + 4*(10*2) + pi*(2^2) = 180 + 4*pi
  const a = rectangle({ size: [10, 10] })
  const b = circle({ radius: 2, segments: 64 })
  const obs = minkowskiSum(a, b)

  t.notThrows(() => geom2.validate(obs))
  t.is(measureArea(obs), 192.54619396218374)

  const [min, max] = measureBoundingBox(obs)
  t.is(min[0], -7)
  t.is(min[1], -7)
  t.is(max[0], 7)
  t.is(max[1], 7)
})

test('minkowskiSum: concave L-shape preserves inner corner', (t) => {
  // L-shape: [10 x 10] minus [6 x 6] quadrant => area = 100 - 36 = 64
  // Brushed by [2 x 2] => outer becomes [12 x 12] (144), inner cutout shrinks from [6 x 6] to [4 x 4] (16)
  // Expected area = 144 - 16 = 128
  const a = subtract(
    rectangle({ size: [10, 10] }),
    rectangle({ size: [8, 8], center: [2, 2] })
  )
  const b = rectangle({ size: [2, 2] })
  const obs = minkowskiSum(a, b)

  t.notThrows(() => geom2.validate(obs))
  t.is(measureArea(obs), 95)

  const [min, max] = measureBoundingBox(obs)
  t.is(min[0], -6)
  t.is(min[1], -6)
  t.is(max[0], 6)
  t.is(max[1], 6)
})

test('minkowskiSum: shape with interior hole shrinks the hole', (t) => {
  // Outer [20 x 20] with inner hole [10 x 10] ⊕ [2 x 2]
  // Outer expands to [22 x 22] (area 484), hole shrinks to [8 x 8] (area 64)
  // Expected area = 484 - 64 = 420, outlines = 2 (outer + hole)
  const a = subtract(
    rectangle({ size: [20, 20] }),
    rectangle({ size: [10, 10] })
  )
  const b = rectangle({ size: [2, 2] })
  const obs = minkowskiSum(a, b)

  t.notThrows(() => geom2.validate(obs))
  t.is(geom2.toOutlines(obs).length, 2)
  t.is(measureArea(obs), 420)
})

test('minkowskiSum: two concave L-shapes (exercises triangulation decomposition)', (t) => {
  const cutoutSize = [8, 8]
  const cutoutCenter = [2, 2]
  const lShape = subtract(
    rectangle({ size: [10, 10] }),
    rectangle({ size: cutoutSize, center: cutoutCenter })
  )

  const obs = minkowskiSum(lShape, lShape)

  t.notThrows(() => geom2.validate(obs))
  t.is(geom2.toOutlines(obs).length, 1)
  t.is(measureArea(obs), 253)
  t.deepEqual(measureBoundingBox(obs), [[-10, -10, 0], [10, 10, 0]])
})

test('minkowskiSum: concave L-shape and shape with hole (exercises hole-bridging decomposition)', (t) => {
  const cutoutSize = [8, 8]
  const cutoutCenter = [2, 2]
  const lShape = subtract(
    rectangle({ size: [10, 10] }),
    rectangle({ size: cutoutSize, center: cutoutCenter })
  )
  const frame = subtract(
    rectangle({ size: [20, 20] }),
    rectangle({ size: [10, 10] })
  )

  const obs = minkowskiSum(lShape, frame)

  t.notThrows(() => geom2.validate(obs))
  t.is(geom2.toOutlines(obs).length, 1)
  t.is(measureArea(obs), 851)
  t.deepEqual(measureBoundingBox(obs), [[-15, -15, 0], [15, 15, 0]])
})

test('minkowskiSum: disconnected multi-island geometries', (t) => {
  const islandSize = [4, 4]
  const islands = union(
    rectangle({ size: islandSize, center: [-6, 0] }),
    rectangle({ size: islandSize, center: [6, 0] })
  )
  const brush = rectangle({ size: [2, 2] })

  const obs = minkowskiSum(islands, brush)

  t.notThrows(() => geom2.validate(obs))
  t.is(geom2.toOutlines(obs).length, 2)
  t.is(measureArea(obs), 72)
  t.deepEqual(measureBoundingBox(obs), [[-9, -3, 0], [9, 3, 0]])
})
