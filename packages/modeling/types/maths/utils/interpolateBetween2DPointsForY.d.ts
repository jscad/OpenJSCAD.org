/**
 * Get the X coordinate of a point with a certain Y coordinate, interpolated between two points.
 *
 * Interpolation is robust even if the points have the same Y coordinate
 *
 * @param {Vec2} point1
 * @param {Vec2} point2
 * @param {number} y
 * @return {number} X coordinate of interpolated point
 * @alias module:modeling/maths/utils.interpolateBetween2DPointsForY
 */
export declare const interpolateBetween2DPointsForY: (point1: Vec2, point2: Vec2, y: number) => number;
