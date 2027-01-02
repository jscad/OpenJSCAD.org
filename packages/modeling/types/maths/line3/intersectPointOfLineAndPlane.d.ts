/**
 * Determine the closest point on the given plane to the given line.
 *
 * NOTES:
 * The point of intersection will be invalid if the line is parallel to the plane, e.g. NaN.
 *
 * @param {Line3} line - line of reference
 * @param {Plane} plane - plane of reference
 * @returns {Vec3} a point on the line
 * @alias module:modeling/maths/line3.intersectPointOfLineAndPlane
 */
export declare const intersectPointOfLineAndPlane: (line: Line3, plane: Plane) => Vec3;
