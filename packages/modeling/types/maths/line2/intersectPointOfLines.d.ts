/**
 * Return the point of intersection between the given lines.
 *
 * NOTES:
 * The point will have Infinity values if the lines are parallel.
 * The point will have NaN values if the lines are the same.
 *
 * @param {Line2} line1 - line of reference
 * @param {Line2} line2 - line of reference
 * @return {Vec2} the point of intersection
 * @alias module:modeling/maths/line2.intersectPointOfLines
 */
export declare const intersectPointOfLines: (line1: Line2, line2: Line2) => Vec2;
