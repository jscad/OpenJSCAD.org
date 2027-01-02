/**
 * Determine if the given object is a valid polygon.
 *
 * Checks for valid data structure, convex polygons, and duplicate points.
 *
 * **NOTE: If the geometry is not valid, an exception will be thrown with details of the geometry error.**
 *
 * @param {Object} object - the object to interrogate
 * @throws {Error} error if the geometry is not valid
 * @alias module:modeling/poly2.validate
 *
 * @example
 * poly2.validate(geometry)
 */
export declare const validate: (object: any) => void;
