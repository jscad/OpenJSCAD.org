/**
 * Determine if the given object is a path2 geometry.
 *
 * @param {any} object - the object to interrogate
 * @returns {object is Path2} true if the object matches a path2
 * @alias module:modeling/path2.isA
 *
 * @example
 * if (path2.isA(geometry)) { ... }
 */
export declare const isA: (object: any) => object is Path2;
