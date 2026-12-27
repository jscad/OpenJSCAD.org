const test = require('ava')

const { TAU } = require('../../maths/constants')

const { appendArc, fromPoints, toPoints } = require('./index')

const { comparePoints } = require('../../../test/helpers/')

test('appendArc: appending to an empty path produces an error', (t) => {
  const p1 = fromPoints({}, [])
  t.throws(() => appendArc({ endpoint: [12, 12] }, p1),
    { message: 'the given path must contain one or more points (as the starting point for the arc)' })
})

test('appendArc: appending to a path produces a new path', (t) => {
  const p1 = fromPoints({}, [[1, 1], [2, 2]])
  let obs = appendArc({ endpoint: [-2, 2] }, p1)
  let pts = toPoints(obs)
  t.is(pts.length, 3)

  // test radius
  const p2 = fromPoints({}, [[27, -22], [27, -3]])
  obs = appendArc({ endpoint: [12, -22], radius: [15, -20] }, p2)
  pts = toPoints(obs)
  t.is(pts.length, 5)

  // test segments
  obs = appendArc({ endpoint: [12, -22], radius: [15, -20], segments: 64 }, p2)
  pts = toPoints(obs)
  t.is(pts.length, 17)

  // test clockwise
  obs = appendArc({ endpoint: [12, -22], radius: [15, -20], clockwise: true }, p2)
  pts = toPoints(obs)
  let exp = [
  [ 27, -22 ],
  [ 27, -3 ],
  [ 24.7485593841743, -12.579008396887021 ],
  [ 19.29019838402471, -19.492932330409836 ],
  [ 12, -22 ]
  ]
  t.is(pts.length, 5)
  t.true(comparePoints(pts, exp))

  // test large
  obs = appendArc({ endpoint: [12, -22], radius: [15, -20], large: true }, p2)
  pts = toPoints(obs)
  t.is(pts.length, 14)

  // test xaxisrotation
  obs = appendArc({ endpoint: [12, -22], radius: [15, -20], xaxisrotation: TAU / 4 }, p2)
  pts = toPoints(obs)
  exp = [
  [ 27, -22 ],
  [ 27, -3 ],
  [ 19.486852090983938, -5.488140907400943 ],
  [ 13.940501387124588, -10.031143708098092 ],
  [ 11.296247566821858, -15.862906638006239 ],
  [ 12, -22 ]
  ]
  t.is(pts.length, 6)
  t.true(comparePoints(pts, exp))

  // test small arc between far points, the radius is scaled up to reach the endpoint
  obs = appendArc({ endpoint: [120, -220], radius: [5, -5] }, p2)
  pts = toPoints(obs)
  t.is(pts.length, 10)
  t.deepEqual(pts[pts.length - 1], [120, -220])
})

test('appendArc: appending to a path produces exact endpoint', (t) => {
  let p1 = fromPoints({}, [[18, 1.8], [1, 3]])
  const endpoint = [1, -3]

  p1 = appendArc({
    endpoint,
    radius: [4, 4],
    segments: 36,
    large: true
  }, p1)

  const pts = toPoints(p1)

  t.deepEqual(pts[pts.length - 1], endpoint)
})

test('appendArc: radius too small for the endpoint produces half of a circle', (t) => {
  // see F.6.6 in https://www.w3.org/TR/SVG/implnote.html#ArcCorrectionOutOfRangeRadii
  for (let i = 0; i < 72; i++) {
    const angle = i / 72 * TAU
    const endpoint = [1.0012 * Math.cos(angle), 1.0012 * Math.sin(angle)]
    const center = [endpoint[0] / 2, endpoint[1] / 2]

    const p1 = appendArc({ endpoint, radius: [0.5, 0.5], segments: 32 }, fromPoints({}, [[0, 0]]))

    const pts = toPoints(p1)
    t.true(pts.length >= 16)
    t.deepEqual(pts[pts.length - 1], endpoint)
    t.true(pts.every((point) => Math.abs(Math.hypot(point[0] - center[0], point[1] - center[1]) - 0.5006) < 0.003))
  }
})
