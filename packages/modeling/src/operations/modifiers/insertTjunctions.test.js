import test from 'ava'

import { comparePolygonLists } from '../../../test/helpers/index.js'

import { geom3, poly3 } from '../../geometries/index.js'

import { cuboid } from '../../primitives/index.js'

import { insertTjunctions } from './insertTjunctions.js'

test('insertTjunctions: split every copy of a side at a shared vertex', (t) => {
  const polygons = []
  const origin = [0, 0, 0]
  for (let i = 0; i < 32; i++) {
    const middle = [1, i, 0]
    const end = [2, 2 * i, 0]
    const top = [1, i, 1]
    polygons.push(poly3.create([origin, middle, end, top]), poly3.create([top, end, origin]))
  }
  const result = insertTjunctions(polygons.concat(polygons))
  t.is(result.length, 2 * polygons.length)
  for (let i = 0; i < result.length; i += 2) {
    const [start, middle, end, top] = polygons[i % polygons.length].vertices
    t.deepEqual(result[i + 1].vertices, [top, end, middle, start])
  }
})

test('insertTjunctions: insertTjunctions produces expected polygons', (t) => {
  const geometry1 = geom3.create()
  const geometry2 = cuboid({ size: [2, 2, 2] })
  const geometry3 = geom3.fromVertices(
    [
      [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]],
      [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]],
      [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]],
      [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]],
      [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]],
      // T junction
      [[-1, -1, 1], [1, -1, 1], [1, 1, 1]],
      [[1, 1, 1], [-1, 1, 1], [0, 0, 1]],
      [[-1, 1, 1], [-1, -1, 1], [0, 0, 1]]
    ]
  )
  const geometry4 = geom3.fromVertices(
    [
      [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]],
      [[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]],
      [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]],
      [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]],
      [[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]],
      // T junctions
      [[-1, -1, 1], [0, -1, 1], [0, 0, 1]],
      [[-1, 0, 1], [-1, -1, 1], [0, 0, 1]],

      [[0, -1, 1], [1, -1, 1], [0, 0, 1]],
      [[1, -1, 1], [1, 0, 1], [0, 0, 1]],

      [[1, 0, 1], [1, 1, 1], [0, 0, 1]],
      [[1, 1, 1], [0, 1, 1], [0, 0, 1]],

      [[0, 1, 1], [-1, 1, 1], [0, 0, 1]],
      [[-1, 1, 1], [-1, 0, 1], [0, 0, 1]]
    ]
  )

  const result1 = insertTjunctions(geom3.toPolygons(geometry1))
  t.is(result1, geom3.toPolygons(geometry1)) // no T junctions

  const result2 = insertTjunctions(geom3.toPolygons(geometry2))
  t.is(result2, geom3.toPolygons(geometry2)) // no T junctions

  // NOTE: insertTjunctions does NOT split the polygon, it just adds a new point at each T

  const result3 = insertTjunctions(geom3.toPolygons(geometry3))
  let exp = [
    poly3.create([[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]),
    poly3.create([[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]]),
    poly3.create([[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]),
    poly3.create([[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]]),
    poly3.create([[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]]),
    poly3.create([[0, 0, 1], [-1, -1, 1], [1, -1, 1], [1, 1, 1]]),
    poly3.create([[1, 1, 1], [-1, 1, 1], [0, 0, 1]]),
    poly3.create([[-1, 1, 1], [-1, -1, 1], [0, 0, 1]])
  ]
  t.not(result3, geom3.toPolygons(geometry3))
  t.true(comparePolygonLists(result3, exp))

  const result4 = insertTjunctions(geom3.toPolygons(geometry4))
  exp = [
    poly3.create([[-1, -1, -1], [-1, -1, 1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]]),
    poly3.create([[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, 0, 1], [1, -1, 1]]),
    poly3.create([[-1, -1, -1], [1, -1, -1], [1, -1, 1], [0, -1, 1], [-1, -1, 1]]),
    poly3.create([[-1, 1, -1], [-1, 1, 1], [0, 1, 1], [1, 1, 1], [1, 1, -1]]),
    poly3.create([[-1, -1, -1], [-1, 1, -1], [1, 1, -1], [1, -1, -1]]),
    poly3.create([[-1, -1, 1], [0, -1, 1], [0, 0, 1]]),
    poly3.create([[-1, 0, 1], [-1, -1, 1], [0, 0, 1]]),
    poly3.create([[0, -1, 1], [1, -1, 1], [0, 0, 1]]),
    poly3.create([[1, -1, 1], [1, 0, 1], [0, 0, 1]]),
    poly3.create([[1, 0, 1], [1, 1, 1], [0, 0, 1]]),
    poly3.create([[1, 1, 1], [0, 1, 1], [0, 0, 1]]),
    poly3.create([[0, 1, 1], [-1, 1, 1], [0, 0, 1]]),
    poly3.create([[-1, 1, 1], [-1, 0, 1], [0, 0, 1]])
  ]
  t.not(result4, geometry4)
  t.true(comparePolygonLists(result4, exp))
})
