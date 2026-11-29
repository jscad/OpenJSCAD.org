import test from 'ava'

import { hash } from './index.js'

test('vec2: hash() should return unique values', (t) => {
  let vec = [0, 0]
  let value

  const epsilon = 0.000019999999999999998
  const spacing = epsilon * 10
  let metrics = { epsilon, minX: -5, minY: -5, maxX: 5, maxY: 5, spacing }

  value = hash(vec, metrics)
  t.is(value, 1250075000)
  value = hash(vec, metrics)
  t.is(value, 1250075000)

  // diffs: epsilon and spacing
  metrics = { epsilon: epsilon * 10, minX: -5, minY: -5, maxX: 5, maxY: 5, spacing: spacing * 10 }

  value = hash(vec, metrics)
  t.is(value, 12507500)
  value = hash(vec, metrics)
  t.is(value, 12507500)

  // diffs: minX
  metrics = { epsilon, minX: -5.5, minY: -5, maxX: 5, maxY: 5, spacing }

  value = hash(vec, metrics)
  t.is(value, 1375080000)
  value = hash(vec, metrics)
  t.is(value, 1375080000)

  // diffs: minY
  metrics = { epsilon, minX: -5.5, minY: -5.5, maxX: 5, maxY: 5, spacing }

  value = hash(vec, metrics)
  t.is(value, 1443832500)
  value = hash(vec, metrics)
  t.is(value, 1443832500)

  // diffs: vec
  vec = [1, 0]
  metrics = { epsilon, minX: -5.5, minY: -5.5, maxX: 5, maxY: 5, spacing }

  value = hash(vec, metrics)
  t.is(value, 1706342500)
  value = hash(vec, metrics)
  t.is(value, 1706342500)

  // diffs: vec
  vec = [1, 1]
  metrics = { epsilon, minX: -5.5, minY: -5.5, maxX: 5, maxY: 5, spacing }

  value = hash(vec, metrics)
  t.is(value, 1706347500)
  value = hash(vec, metrics)
  t.is(value, 1706347500)
})
