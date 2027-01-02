/**
 * Determine if the given object is a valid 2D geometry.
 *
 * Checks for closedness, self-edges, and valid data points.
 *
 * **NOTE: If the geometry is not valid, an exception will be thrown with details of the geometry error.**
 *
 * @param {Object} object - the object to interrogate
 * @throws {Error} error if the geometry is not valid
 * @alias module:modeling/geom2.validate
 *
 * @example
 * const geometry = geom2.validate(geometry)
 */
export declare const validate: (object: any) => void;
