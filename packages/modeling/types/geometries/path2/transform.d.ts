/**
 * Transform the given geometry using the given matrix.
 *
 * This is a lazy transform of the points, as this function only adjusts the transforms.
 * The transforms are applied when accessing the points via toPoints().
 *
 * @param {Mat4} matrix - the matrix to transform with
 * @param {Path2} geometry - the geometry to transform
 * @returns {Path2} a new path
 * @alias module:modeling/path2.transform
 *
 * @example
 * let newPath = path2.transform(mat4.fromZRotation(TAU / 8), path)
 */
export declare const transform: (matrix: Mat4, geometry: Path2) => Path2;
