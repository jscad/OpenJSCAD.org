/**
 * Reverses the given geometry so that the outline points are flipped in the opposite order.
 *
 * This swaps the left (interior) and right (exterior) edges.
 *
 * @param {Geom2} geometry - the geometry to reverse
 * @returns {Geom2} the new reversed geometry
 * @alias module:modeling/geom2.reverse
 *
 * @example
 * let newGeometry = geom2.reverse(geometry)
 */
export declare const reverse: (geometry: Geom2) => Geom2;
