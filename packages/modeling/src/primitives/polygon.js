import * as geom2 from '../geometries/geom2/index.js'

/**
 * Construct a polygon in two dimensional space from a list of points, or a list of points and paths.
 *
 * NOTE: The ordering of points is important, and must define a counter clockwise rotation of points.
 *
 * @param {Object} options - options for construction
 * @param {Array<Vec2> | Array<Array<Vec2>>} [options.points] - points of the polygon : either flat or nested array of 2D points
 * @param {Array<number> | Array<Array<number>>} [options.paths] - paths of the polygon : either flat or nested array of point indexes
 * @param {'counterclockwise' | 'clockwise'} [options.orientation='counterclockwise'] - orientation of points
 * @returns {Geom2} new 2D geometry
 * @alias module:modeling/primitives.polygon
 *
 * @example
 * let roof = [[10, 11], [0, 11], [5, 20]]
 * let wall = [[0, 0], [10, 0], [10, 10], [0, 10]]
 *
 * let poly = polygon({ points: roof })
 * or
 * let poly = polygon({ points: [roof, wall] })
 * or
 * let poly = polygon({ points: roof, paths: [0, 1, 2] })
 * or
 * let poly = polygon({ points: [roof, wall], paths: [[0, 1, 2], [3, 4, 5, 6]] })
 */
export const polygon = (options = {}) => {
  const {
    points = [],
    paths = [],
    orientation = 'counterclockwise'
  } = options

  if (!(Array.isArray(points) && Array.isArray(paths))) throw new Error('points and paths must be arrays')

  const listOfPolys = /** @type {Array<Array<Vec2>>} */ (
    Array.isArray(points[0]) && Array.isArray(points[0][0]) ? points : [points]
  )

  listOfPolys.forEach((list, i) => {
    if (!Array.isArray(list)) throw new Error('list of points ' + i + ' must be an array')
    if (list.length < 3) throw new Error('list of points ' + i + ' must contain three or more points')
    list.forEach((point, j) => {
      if (!Array.isArray(point)) throw new Error('list of points ' + i + ', point ' + j + ' must be an array')
      if (point.length < 2) throw new Error('list of points ' + i + ', point ' + j + ' must contain by X and Y values')
    })
  })

  let listOfPaths = paths
  if (paths.length === 0) {
    // create a list of paths based on the points
    let count = 0
    listOfPaths = listOfPolys.map((list) => list.map(() => count++))
  }

  // flatten the listOfPoints for indexed access
  const allPoints = []
  listOfPolys.forEach((list) => list.forEach((point) => allPoints.push(point)))

  const outlines = []
  listOfPaths.forEach((path) => {
    const setOfPoints = path.map((index) => allPoints[index])
    outlines.push(setOfPoints)
  })

  let geometry = geom2.create(outlines)
  if (orientation === 'clockwise') {
    geometry = geom2.reverse(geometry)
  }
  return geometry
}
