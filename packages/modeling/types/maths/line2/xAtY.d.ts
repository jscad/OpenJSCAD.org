/**
 * Determine the X coordinate of the given line at the Y coordinate.
 *
 * The X coordinate will be Infinity if the line is parallel to the X axis.
 *
 * @param {Line2} line - line of reference
 * @param {number} y - Y coordinate on the line
 * @return {number} the X coordinate on the line
 * @alias module:modeling/maths/line2.xAtY
 */
export declare const xAtY: (line: Line2, y: number) => number;
