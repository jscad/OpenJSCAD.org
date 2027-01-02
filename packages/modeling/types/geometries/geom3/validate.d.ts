/**
 * Determine if the given object is a valid 3D geometry.
 *
 * Checks for valid data structure, convex polygon faces, and manifold edges.
 *
 * **NOTE: If the geometry is not valid, an exception will be thrown with details of the geometry error.**
 *
 * @param {Object} object - the object to interrogate
 * @throws {Error} error if the geometry is not valid
 * @alias module:modeling/geom3.validate
 *
 * @example
 * if (geom3.validate(geometry)) { ... }
 */
export declare const validate: (object: any) => void;
