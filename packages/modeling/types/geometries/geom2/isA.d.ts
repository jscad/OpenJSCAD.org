/**
 * Determine if the given object is a 2D geometry.
 *
 * @param {any} object - the object to interrogate
 * @returns {object is Geom2} true, if the object matches a geom2 based object
 * @alias module:modeling/geom2.isA
 *
 * @example
 * if (geom2.isA(geometry)) { ... }
 */
export declare const isA: (object: any) => object is Geom2;
