/**
 * Create a line from the intersection of the given planes.
 *
 * @param {Line3} out - receiving line
 * @param {Plane} plane1 - first plane of reference
 * @param {Plane} plane2 - second plane of reference
 * @returns {Line3} out
 * @alias module:modeling/maths/line3.fromPlanes
 */
export declare const fromPlanes: (out: Line3, plane1: Plane, plane2: Plane) => Line3;
