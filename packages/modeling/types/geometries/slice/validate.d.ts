/**
 * Determine if the given object is a valid slice.
 *
 * Checks for valid data points.
 *
 * **NOTE: If the geometry is not valid, an exception will be thrown with details of the geometry error.**
 *
 * @param {Object} object - the object to interrogate
 * @throws {Error} error if the geometry is not valid
 * @alias module:modeling/slice.validate
 */
export declare const validate: (object: any) => void;
