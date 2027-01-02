/**
 * Transform the given objects using the given matrix.
 * @param {Mat4} matrix - a transformation matrix
 * @param {...any} objects - the objects to transform
 * @return {any} the transformed object, or a list of transformed objects
 * @alias module:modeling/transforms.transform
 *
 * @example
 * const newSphere = transform(mat4.rotateX(mat4.create(), TAU / 8), sphere())
 */
export declare const transform: (matrix: Mat4, ...objects: any[]) => any;
