/**
 * Check whether the given polygon is simple, i.e. does not intersect itself.
 * @see https://en.wikipedia.org/wiki/Simple_polygon
 *
 * @param {Poly2} polygon - the polygon to interrogate
 * @returns {Boolean} true if simple
 * @alias module:modeling/poly2.isSimple
 *
 * @example
 * if (poly2.isSimple(geometry)) { ... }
 */
export declare const isSimple: (polygon: Poly2) => boolean;
