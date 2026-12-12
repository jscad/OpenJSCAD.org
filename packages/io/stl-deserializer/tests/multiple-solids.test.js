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

// binary STL: 80 byte header, triangle count, then 50 bytes per triangle
const binaryStl = (triangles) => {
  const buffer = Buffer.alloc(84 + triangles.length * 50)
  buffer.writeUInt32LE(triangles.length, 80)
  let offset = 84
  for (const t of triangles) {
    offset += 12 // normal, left as zero
    for (const v of t) {
      buffer.writeFloatLE(v[0], offset)
      buffer.writeFloatLE(v[1], offset + 4)
      buffer.writeFloatLE(v[2], offset + 8)
      offset += 12
    }
    offset += 2 // attribute byte count
  }
  return buffer
}

test('ascii stl with two solids returns one geometry per solid', (t) => {
  const input = solid('A', 0) + solid('B', 10)

  const observed = deserializer.deserialize({ filename: 'two', output: 'geometry', addMetaData: false }, input)

  t.is(observed.length, 2)
  t.is(observed[0].polygons.length, 1)
  t.is(observed[1].polygons.length, 1)
})

test('ascii stl with splitSolids false returns one geometry for the file', (t) => {
  const input = solid('A', 0) + solid('B', 10)

  const observed = deserializer.deserialize({ filename: 'two', output: 'geometry', addMetaData: false, splitSolids: false }, input)

  t.is(observed.length, 1)
  t.is(observed[0].polygons.length, 2)
  const xs = observed[0].polygons.flatMap((p) => p.vertices.map((v) => v[0])).sort((a, b) => a - b)
  t.deepEqual(xs, [0, 0, 1, 10, 10, 11])
})

test('ascii stl with one solid gives one geometry with splitSolids on or off', (t) => {
  const input = solid('A', 0)

  const split = deserializer.deserialize({ filename: 'one', output: 'geometry', addMetaData: false }, input)
  const merged = deserializer.deserialize({ filename: 'one', output: 'geometry', addMetaData: false, splitSolids: false }, input)

  t.is(split.length, 1)
  t.is(merged.length, 1)
  t.is(split[0].polygons.length, 1)
  t.is(merged[0].polygons.length, 1)
})

test('binary stl has no solid boundary and returns one geometry', (t) => {
  const input = binaryStl([
    [[0, 0, 0], [1, 0, 0], [0, 1, 0]],
    [[10, 0, 0], [11, 0, 0], [10, 1, 0]]
  ])

  const merged = deserializer.deserialize({ filename: 'two', output: 'geometry', addMetaData: false, splitSolids: false }, input)
  const split = deserializer.deserialize({ filename: 'two', output: 'geometry', addMetaData: false, splitSolids: true }, input)

  t.is(merged.length, 1)
  t.is(merged[0].polygons.length, 2)
  t.is(split.length, 1)
  t.is(split[0].polygons.length, 2)
})
