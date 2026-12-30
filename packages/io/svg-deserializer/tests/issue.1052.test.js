const test = require('ava')

const deserializer = require('../src/index.js')

// a path that closes itself (returns to its start point) and then continues
const path = '<path d="M0 0 L10 0 L10 10 L0 0 L-10 0 L-10 -10 L0 0 Z"/>'

test('deserialize issue 1052 pathSelfClosed applies to paths inside groups', (t) => {
  const svg = `<svg><g>${path}</g></svg>`

  t.throws(() => {
    deserializer.deserialize({ output: 'geometry' }, svg)
  }, { instanceOf: Error, message: /Path closed itself/ })

  let shapes = deserializer.deserialize({ output: 'geometry', pathSelfClosed: 'split' }, svg)
  t.is(shapes.length, 2)

  shapes = deserializer.deserialize({ output: 'geometry', pathSelfClosed: 'trim' }, svg)
  t.is(shapes.length, 1)
})

test('deserialize issue 1052 pathSelfClosed applies to paths inside nested groups', (t) => {
  const svg = `<svg><g><g>${path}</g></g></svg>`

  const shapes = deserializer.deserialize({ output: 'geometry', pathSelfClosed: 'split' }, svg)
  t.is(shapes.length, 2)
})

test('deserialize issue 1052 same result for paths inside and outside groups', (t) => {
  const inside = deserializer.deserialize({ output: 'geometry', pathSelfClosed: 'split' }, `<svg><g>${path}</g></svg>`)
  const outside = deserializer.deserialize({ output: 'geometry', pathSelfClosed: 'split' }, `<svg>${path}</svg>`)
  t.is(inside.length, outside.length)
})
