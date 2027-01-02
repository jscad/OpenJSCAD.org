/**
 * Measure the signed volume of the given polygon, which must be convex.
 *
 * The volume is that formed by the tetrahedron connected to the axis [0,0,0],
 * and will be positive or negative based on the rotation of the vertices.
 * @see http://chenlab.ece.cornell.edu/Publication/Cha/icip01_Cha.pdf
 *
 * @param {Poly3} polygon - the polygon to measure
 * @return {Number} volume of the polygon
 * @alias module:modeling/poly3.measureSignedVolume
 *
 * @example
 * const volume = poly3.measureSignedVolumne(polyA)
 */
export declare const measureSignedVolume: (polygon: Poly3) => number;
