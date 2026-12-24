import { expectType, expectNotType, expectError } from 'tsd'

import { geometries, modifiers, primitives } from './'

const { geom2, geom3 } = geometries

expectType(geom2.create())
expectType<geom2.Geom2>(geom2.create([]))
expectType<geom2.Geom2>(
  geom2.create(
    [
      [[0, 0], [1, 1]],
      [[1, 1], [2, 2]]
    ]
  )
)
expectError(geom2.create([null]))
expectNotType<
  Parameters<typeof geom2.create>[0]
>(
  [
    [[0, 0, 0], [1, 1, 1]],
    [[1, 1, 1], [2, 2, 2]]
  ]
)

const cube = primitives.cube()
expectType<geom3.Geom3>(modifiers.generalize({ triangulate: true }, cube))
expectType<geom3.Geom3[]>(modifiers.generalize({ snap: true }, cube, cube))
expectType<geom3.Geom3>(modifiers.snap(cube))
expectType<geom3.Geom3[]>(modifiers.snap(cube, cube))
