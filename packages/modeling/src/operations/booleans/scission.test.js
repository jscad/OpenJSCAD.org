import test from 'ava'

import { geom2, geom3 } from '../../geometries/index.js'

import { measureArea, measureVolume } from '../../measurements/index.js'

import { cube, square, torus } from '../../primitives/index.js'

import { scission, subtract, union } from './index.js'

test('scission: scission of one or more geom3 objects produces expected geometry', (t) => {
  const geometry1 = geom3.create()
  const geometry2 = cube({ size: 5 })
  const geometry3 = cube({ size: 5, center: [5, 5, 5] })

  // scission of one object
  const result1 = scission(geometry1)
  t.is(result1.length, 0) // empty geometry, no pieces

  // scission of three objects
  const result2 = scission(geometry1, geometry2, geometry3)
  t.is(result2.length, 3)
  t.is(result2[0].length, 0)
  t.is(result2[1].length, 1)
  t.notThrows(() => geom3.validate(result2[1][0]))
  t.is(result2[2].length, 1)
  t.notThrows(() => geom3.validate(result2[2][0]))
})

test('scission: a late bridge joins geom3 pieces without reordering polygons', (t) => {
  const faces = (x) => geom3.toPolygons(cube({ size: 2, center: [x, x, x] }))
  // The last cube touches each of the first two at a single vertex.
  const connected = [...faces(0), ...faces(4), ...faces(2)]
  const separate = faces(10)
  const polygons = [connected[0], ...separate, ...connected.slice(1)]
  const pieces = scission(geom3.create(polygons))

  t.is(pieces.length, 2)
  const first = geom3.toPolygons(pieces[0])
  const second = geom3.toPolygons(pieces[1])
  t.is(first.length, connected.length)
  t.is(second.length, separate.length)
  connected.forEach((polygon, i) => t.is(first[i], polygon))
  separate.forEach((polygon, i) => t.is(second[i], polygon))
})

test('scission: geom3 joins nearby vertices only within the same grid cell', (t) => {
  const faces = geom3.toPolygons(cube({ size: 2 }))
  const split = (gap) => {
    const other = cube({ size: 1, center: [1.5 + gap, 1.5, 1.5] })
    return scission(geom3.create([...faces, ...geom3.toPolygons(other)]))
  }

  t.is(split(1e-7).length, 1)
  t.is(split(1e-3).length, 2)
})

test('scission: scission of complex geom3 produces expected geometry', (t) => {
  const geometry1 = torus({ outerRadius: 40, innerRadius: 5, outerSegments: 16, innerSegments: 16 })
  const geometry2 = torus({ outerRadius: 20, innerRadius: 5, outerSegments: 16, innerSegments: 16 })
  const geometry3 = union(geometry1, geometry2)

  const pc1 = geom3.toPolygons(geometry1).length
  const pc2 = geom3.toPolygons(geometry2).length
  const pc3 = geom3.toPolygons(geometry3).length

  t.is(pc1, 512)
  t.is(pc2, 512)
  t.is(pc3, 512) // due to retessellate

  const result1 = scission(geometry3)
  t.is(result1.length, 2)
  t.notThrows.skip(() => geom3.validate(result1[0]))
  t.notThrows.skip(() => geom3.validate(result1[1]))
  t.is(measureArea(result1[0]), 7720.030650854801)
  t.is(measureArea(result1[1]), 3860.015325427399)
  t.is(measureVolume(result1[0]), 18745.166004060942)
  t.is(measureVolume(result1[1]), 9372.583002030477)

  const rc1 = geom3.toPolygons(result1[0]).length
  const rc2 = geom3.toPolygons(result1[1]).length

  t.is(rc1, 256)
  t.is(rc2, 256)
})

test('scission: scission of one or more geom2 objects produces expected geometry', (t) => {
  const geometry1 = geom2.create()
  const geometry2 = square({ size: 5 })
  const geometry3 = square({ size: 5, center: [10.0, 10.0] })

  // scission of one empty object
  const result1 = scission(geometry1)
  t.is(result1.length, 0)

  // scission of single solid object
  const result2 = scission(geometry2)
  t.is(result2.length, 1)
  t.notThrows(() => geom2.validate(result2[0]))
  t.is(measureArea(result2[0]), 25)

  // scission of three objects
  const result3 = scission(geometry1, geometry2, geometry3)
  t.is(result3.length, 3)
  t.is(result3[0].length, 0)
  t.is(result3[1].length, 1)
  t.notThrows(() => geom2.validate(result3[1][0]))
  t.is(result3[2].length, 1)
  t.notThrows(() => geom2.validate(result3[2][0]))
})

test('scission: scission of complex geom2 with holes and nested islands produces expected geometry', (t) => {
  // Outer ring: 40x40 square (area 1600) with 20x20 hole (area 400) => net area 1200
  const outerRing = subtract(square({ size: 40 }), square({ size: 20 }))
  // Inner island sitting inside the outer ring's hole: 10x10 square (area 100)
  const innerIsland = square({ size: 10 })
  // Separate distant ring: 20x20 square (area 400) with 10x10 hole (area 100) => net area 300
  const distantRing = subtract(
    square({ size: 20, center: [60.0, 0.0] }),
    square({ size: 10, center: [60.0, 0.0] })
  )

  const combined = union(outerRing, innerIsland, distantRing)
  const pieces = scission(combined)

  t.is(pieces.length, 3)
  for (const piece of pieces) {
    t.notThrows(() => geom2.validate(piece))
  }

  const areas = pieces.map((p) => Math.round(measureArea(p))).sort((a, b) => a - b)
  t.deepEqual(areas, [100, 300, 1200])
})

test('scission: scission of geom2 handles touching vertices and collinear points', (t) => {
  // Two squares touching at a single shared corner, with extra collinear vertices along edges
  const sq1 = geom2.create([
    [
      [0.0, 0.0],
      [2.5, 0.0],
      [5.0, 0.0],
      [5.0, 2.5],
      [5.0, 5.0],
      [0.0, 5.0]
    ]
  ])
  const sq2 = geom2.create([
    [
      [5.0, 5.0],
      [10.0, 5.0],
      [10.0, 10.0],
      [5.0, 10.0]
    ]
  ])

  const combined = geom2.create([...geom2.toOutlines(sq1), ...geom2.toOutlines(sq2)])
  const pieces = scission(combined)

  t.is(pieces.length, 2)
  t.notThrows(() => geom2.validate(pieces[0]))
  t.notThrows(() => geom2.validate(pieces[1]))
  t.is(measureArea(pieces[0]), 25)
  t.is(measureArea(pieces[1]), 25)
})
