import test from 'ava'

import { comparePoints } from '../../../test/helpers/index.js'

import { colorize } from '../../colors/index.js'

import { geom2, geom3, poly3 } from '../../geometries/index.js'

import { measureArea } from '../../measurements/index.js'

import { cube, torus } from '../../primitives/index.js'

import { project } from './index.js'

test('project (defaults)', (t) => {
  const geometry0 = geom3.create()
  const geometry1 = cube({ size: 10 })
  const geometry2 = 'hi'
  const geometry3 = undefined
  const geometry4 = null

  const results = project({ }, geometry0, geometry1, geometry2, geometry3, geometry4)
  t.is(results.length, 5)
  t.notThrows(() => geom2.validate(results[0]))
  t.notThrows(() => geom2.validate(results[1]))
  t.is(results[2], geometry2)
  t.is(results[3], geometry3)
  t.is(results[4], geometry4)

  const result = project({ }, torus({ innerSegments: 4, outerSegments: 4 }))
  t.notThrows(() => geom2.validate(result))
  const pts = geom2.toPoints(result)
  const exp = [
    [-5, 0],
    [0, -5],
    [5, 0],
    [0, 5],
    [0, 3],
    [3, 0],
    [0, -3],
    [-3, 0]
  ]
  t.true(comparePoints(pts, exp))
})

test('project torus (X and Y axis)', (t) => {
  let result = project({ axis: [1, 0, 0], origin: [1, 0, 0] }, torus({ outerSegments: 4 }))
  t.notThrows(() => geom2.validate(result))
  t.is(result.outlines.length, 1)
  t.is(measureArea(result), 19.121454755999995)

  result = project({ axis: [0, 1, 0], origin: [0, -1, 0] }, torus({ outerSegments: 4 }))
  t.notThrows(() => geom2.validate(result))
  t.is(result.outlines.length, 1)
  t.is(measureArea(result), 19.121454756)
})

test('project torus (martinez issue #155)', (t) => {
  const result = project(
    { axis: [0, 1, 0], origin: [0, -1, 0] },
    torus({ innerSegments: 8, outerSegments: 4 })
  )
  t.notThrows(() => geom2.validate(result))
  t.is(measureArea(result), 18.828439999999997)
  t.notThrows(() => geom2.validate(result))
})

test('project: preserves color', (t) => {
  const redCube = colorize([1, 0, 0], cube())
  const result = project({ }, redCube)
  t.deepEqual(result.color, [1, 0, 0, 1])
})

test('project: empty geometry', (t) => {
  const obj = geom3.create()
  const result = project({ }, obj)
  t.notThrows(() => geom2.validate(result))
  t.is(measureArea(result), 0)
})

test('project: oblique plane, -Z axis, micro-scale, and edge-on collapsed projections', (t) => {
  // -Z axis projection (180-degree vector rotation)
  const negZ = project({ axis: [0.0, 0.0, -1.0] }, cube({ size: 10 }))
  t.notThrows(() => geom2.validate(negZ))
  t.is(measureArea(negZ), 100)

  // Diagonal [1, 1, 1] projection of a 10x10x10 cube produces a regular hexagon of area 100 * sqrt(3)
  const diag = project({ axis: [1.0, 1.0, 1.0] }, cube({ size: 10 }))
  t.notThrows(() => geom2.validate(diag))
  t.is(measureArea(diag), 173.20499999999998)

  // Micro-scale geometry verifies scale-adaptive epsilon from measureMetrics()
  const tiny = project({ axis: [1.0, 0.0, 0.0] }, cube({ size: 0.0001 }))
  t.notThrows(() => geom2.validate(tiny))
  t.true(Math.abs(measureArea(tiny) - 1e-8) < 1e-18)

  // Edge-on single polygon (non-zero epsilon, zero valid projections -> exercises projPolys.length === 0)
  const poly = poly3.create([[0.0, 0.0, 0.0], [10.0, 0.0, 0.0], [0.0, 10.0, 0.0]])
  const flat = colorize([0.0, 1.0, 0.0], geom3.create([poly]))
  const edgeOn = project({ axis: [1.0, 0.0, 0.0] }, flat)
  t.notThrows(() => geom2.validate(edgeOn))
  t.is(measureArea(edgeOn), 0)
  t.deepEqual(edgeOn.color, [0.0, 1.0, 0.0, 1.0])
})
