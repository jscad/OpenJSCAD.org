export type SplitResult = {
    type: number;
    front: Poly3 | null;
    back: Poly3 | null;
};
/**
 * @typedef {Object} SplitResult
 * @property {number} type
 * @property {Poly3 | null} front
 * @property {Poly3 | null} back
 */
/**
 * Split the given polygon by the given plane.
 *
 * The result is updated in place to improve performance (no allocation):
 *   result.type:
 *     0: coplanar-front
 *     1: coplanar-back
 *     2: front
 *     3: back
 *     4: spanning
 *
 * In case the polygon is spanning (4):
 *   result.front contains null or a polygon (front part)
 *   result.back contains null or a polygon (back part)
 *
 * @param {SplitResult} result - object to update with the result
 * @param {Plane} splane - plane to split across
 * @param {Poly3} polygon - polygon to split
 * @returns {SplitResult} the updated result object
 */
export declare const splitPolygonByPlane: (result: SplitResult, splane: Plane, polygon: Poly3) => SplitResult;
