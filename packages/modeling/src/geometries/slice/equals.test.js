import test from 'ava'

import { equals, fromVertices, transform } from './index.js'

test('slice: equals() should return proper value', (t) => {
  const sliceA = fromVertices([[0, 0], [1, 0], [1, 1]])
  const sliceB = fromVertices([[0, 1], [1, 0], [1, 1]])
  const sliceC = fromVertices([[0, 0], [1, 0], [1, 1], [0, 1]])
  const sliceD = transform([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1], sliceA)

  t.true(equals(sliceA, sliceA))

  t.false(equals(sliceA, sliceB))
  t.false(equals(sliceB, sliceA))

  t.false(equals(sliceA, sliceC))
  t.false(equals(sliceC, sliceA))

  t.false(equals(sliceA, sliceD))
  t.false(equals(sliceD, sliceA))
})
