/**
 * Determine if the given object is a valid path3.
 *
 * Checks for valid vertices, and duplicate vertices.
 *
 * **NOTE: If the geometry is not valid, an exception will be thrown with details of the geometry error.**
 *
 * @param {Object} object - the object to interrogate
 * @throws {Error} error if the geometry is not valid
 * @alias module:modeling/path3.validate
 *
 * @example
 * path3.vaidate(geometry)
 */
export declare const validate: (object: any) => void;
