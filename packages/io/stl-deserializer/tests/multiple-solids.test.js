const test = require('ava')

const deserializer = require('../index.js')

const solid = (name, x) => `solid ${name}
facet normal 0 0 1
 outer loop
  vertex ${x} 0 0
  vertex ${x + 1} 0 0
  vertex ${x} 1 0
 endloop
endfacet
endsolid ${name}
`

test('ascii stl with two solids returns one geometry per solid', (t) => {
  const input = solid('A', 0) + solid('B', 10)

  const observed = deserializer.deserialize({ filename: 'two', output: 'geometry', addMetaData: false }, input)

  t.is(observed.length, 2)
  t.is(observed[0].polygons.length, 1)
  t.is(observed[1].polygons.length, 1)
})
