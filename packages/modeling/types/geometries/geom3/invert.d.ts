/**
 * Invert the given geometry, transposing solid and empty space.
 *
 * @param {Geom3} geometry - the geometry to invert
 * @returns {Geom3} a new geometry
 * @alias module:modeling/geom3.invert
 *
 * @example
 * let inverted = geom3.invert(geometry)
 */
export declare const invert: (geometry: Geom3) => Geom3;
