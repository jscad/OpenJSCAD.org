import test from 'ava'

import { hash } from './index.js'

test('vec3: hash() should return unique values', (t) => {
  let vec = [0, 0, 0]
  let value

  const epsilon = 0.000019999999999999998
  const spacing = epsilon * 10
  const minX = -5
  const minY = -5
  const minZ = -5
  const maxX = 5
  const maxY = 5
  const maxZ = 5
  let metrics = { epsilon, minX, minY, minZ, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 62506250175000)
  value = hash(vec, metrics)
  t.is(value, 62506250175000)

  // diffs: epsilon and spacing
  metrics = { epsilon: epsilon * 10, minX, minY, minZ, maxX, maxY, maxZ, spacing: spacing * 10 }

  value = hash(vec, metrics)
  t.is(value, 62562517500)
  value = hash(vec, metrics)
  t.is(value, 62562517500)

  // diffs: minX
  metrics = { epsilon, minX: -5.5, minY, minZ, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 68756750185000)
  value = hash(vec, metrics)
  t.is(value, 68756750185000)

  // diffs: minY
  metrics = { epsilon, minX, minY: -5.5, minZ, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 65631500180000)
  value = hash(vec, metrics)
  t.is(value, 65631500180000)

  // diffs: minZ
  metrics = { epsilon, minX, minY, minZ: -5.5, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 65631437677500)
  value = hash(vec, metrics)
  t.is(value, 65631437677500)

  // diffs: vec
  vec = [1, 0, 0]
  metrics = { epsilon, minX, minY, minZ, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 75007250195000)
  value = hash(vec, metrics)
  t.is(value, 75007250195000)

  // diffs: vec
  vec = [1, 1, 0]
  metrics = { epsilon, minX, minY, minZ, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 75007500205000)
  value = hash(vec, metrics)
  t.is(value, 75007500205000)

  // diffs: vec
  vec = [1, 1, 1]
  metrics = { epsilon, minX, minY, minZ, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 75007500210000)
  value = hash(vec, metrics)
  t.is(value, 75007500210000)

  // diffs: vec
  vec = [1, -1, 1]
  metrics = { epsilon, minX, minY, minZ, maxX, maxY, maxZ, spacing }

  value = hash(vec, metrics)
  t.is(value, 75007000190000)
  value = hash(vec, metrics)
  t.is(value, 75007000190000)
})
