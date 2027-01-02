/**
 * Create a new 2D geometry from a list of sides.
 *
 * @deprecated 3.0
 * @param {Array} sides - list of sides to create outlines from
 * @returns {Geom2} a new geometry
 * @alias module:modeling/geom2.fromSides
 *
 * @example
 * let geometry = geom2.fromSides([[[0, 0], [1, 0]], [[1, 0], [1, 1]], [[1, 1], [0, 0]]])
 */
export declare const fromSides: (sides: any[]) => Geom2;
