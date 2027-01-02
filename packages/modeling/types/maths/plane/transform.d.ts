/**
 * Transform the given plane using the given matrix
 *
 * @param {Plane} out - receiving plane
 * @param {Plane} plane - plane to transform
 * @param {Mat4} matrix - matrix to transform with
 * @return {Plane} out
 * @alias module:modeling/maths/plane.transform
 */
export declare const transform: (out: Plane, plane: Plane, matrix: Mat4) => Plane;
