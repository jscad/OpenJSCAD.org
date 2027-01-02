/**
 * Represents an unbounded line in 2D space, positioned at a point of origin.
 * A line is parametrized by a normal vector (perpendicular to the line,
 * rotated 90 degrees counterclockwise) and distance from the origin.
 *
 * Equation: A Point (P) is on Line (L) if dot(L.normal, P) == L.distance
 *
 * The contents of the array are a normal [0,1] and a distance.
 *
 * @typedef {[number, number, number]} Line2
 */
export type Line2 = [number, number, number];
/**
 * Create a line, positioned at 0,0, and running along the X axis.
 *
 * @returns {Line2} a new unbounded line
 * @alias module:modeling/maths/line2.create
 */
export declare const create: () => Line2;
