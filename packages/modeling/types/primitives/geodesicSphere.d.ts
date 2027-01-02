/**
 * Construct a geodesic sphere based on icosahedron symmetry.
 *
 * @param {Object} [options] - options for construction
 * @param {Number} [options.radius=1] - target radius of sphere
 * @param {Number} [options.frequency=6] - subdivision frequency per face, multiples of 6
 * @returns {Geom3} new 3D geometry
 * @alias module:modeling/primitives.geodesicSphere
 *
 * @example
 * let myshape = geodesicSphere({radius: 15, frequency: 18})
 */
export declare const geodesicSphere: (options?: {
    radius?: number;
    frequency?: number;
}) => Geom3;
