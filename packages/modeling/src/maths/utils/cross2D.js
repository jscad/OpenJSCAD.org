/**
 * Computes 2x the signed area of triangle (o, a, b) in 2D.
 * > 0: Counter-clockwise (left turn)
 * < 0: Clockwise (right turn)
 * = 0: Collinear
 *
 * @param {Vec2} o - origin point
 * @param {Vec2} a - first point
 * @param {Vec2} b - second point
 * @return {Number} 2x signed area
 * @alias module:modeling/maths/utils.cross2D
 */
export const cross2D = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
