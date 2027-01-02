/**
 * Transform the given geometry using the given matrix.
 *
 * This is a lazy transform of the outlines, as this function only adjusts the transforms.
 * The transforms are applied when accessing the outlines via toOutlines().
 *
 * @param {Mat4} matrix - the matrix to transform with
 * @param {Geom2} geometry - the geometry to transform
 * @returns {Geom2} a new geometry
 * @alias module:modeling/geom2.transform
 *
 * @example
 * let newGeometry = geom2.transform(fromZRotation(TAU / 4), geometry)
 */
export declare const transform: (matrix: Mat4, geometry: Geom2) => Geom2;
