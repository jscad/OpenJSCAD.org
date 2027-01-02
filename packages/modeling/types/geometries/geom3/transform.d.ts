/**
 * Transform the given geometry using the given matrix.
 *
 * This is a lazy transform of the polygons, as this function only adjusts the transforms.
 *
 * @param {Mat4} matrix - the matrix to transform with
 * @param {Geom3} geometry - the geometry to transform
 * @returns {Geom3} a new geometry
 * @alias module:modeling/geom3.transform
 *
 * @example
 * let newGeometry = geom3.transform(fromXRotation(TAU / 4), geometry)
 */
export declare const transform: (matrix: Mat4, geometry: Geom3) => Geom3;
