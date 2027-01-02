/**
 * Scale the given objects using the given options.
 * @param {Vec2|Vec3|Array<number>} factors - X, Y, Z factors by which to scale the objects
 * @param {...any} objects - the objects to scale
 * @return {any} the scaled object, or a list of scaled objects
 * @alias module:modeling/transforms.scale
 *
 * @example
 * let myshape = scale([5, 0, 10], sphere())
 */
export declare const scale: (factors: Vec2 | Vec3 | Array<number>, ...objects: any[]) => any;
/**
 * Scale the given objects about the X axis using the given options.
 * @param {number} factor - X factor by which to scale the objects
 * @param {...any} objects - the objects to scale
 * @return {any} the scaled object, or a list of scaled objects
 * @alias module:modeling/transforms.scaleX
 */
export declare const scaleX: (factor: number, ...objects: any[]) => any;
/**
 * Scale the given objects about the Y axis using the given options.
 * @param {number} factor - Y factor by which to scale the objects
 * @param {...any} objects - the objects to scale
 * @return {any} the scaled object, or a list of scaled objects
 * @alias module:modeling/transforms.scaleY
 */
export declare const scaleY: (factor: number, ...objects: any[]) => any;
/**
 * Scale the given objects about the Z axis using the given options.
 * @param {number} factor - Z factor by which to scale the objects
 * @param {...any} objects - the objects to scale
 * @return {any} the scaled object, or a list of scaled objects
 * @alias module:modeling/transforms.scaleZ
 */
export declare const scaleZ: (factor: number, ...objects: any[]) => any;
