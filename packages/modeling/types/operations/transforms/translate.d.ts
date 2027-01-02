/**
 * Translate the given objects using the given options.
 * @param {Vec2|Vec3|Array<number>} offset - offset (vector) of which to translate the objects
 * @param {...any} objects - the objects to translate
 * @return {any} the translated object, or a list of translated objects
 * @alias module:modeling/transforms.translate
 *
 * @example
 * const newSphere = translate([5, 0, 10], sphere())
 */
export declare const translate: (offset: Vec2 | Vec3 | Array<number>, ...objects: any[]) => any;
/**
 * Translate the given objects along the X axis using the given options.
 * @param {number} offset - X offset of which to translate the objects
 * @param {...any} objects - the objects to translate
 * @return {any} the translated object, or a list of translated objects
 * @alias module:modeling/transforms.translateX
 */
export declare const translateX: (offset: number, ...objects: any[]) => any;
/**
 * Translate the given objects along the Y axis using the given options.
 * @param {number} offset - Y offset of which to translate the geometries
 * @param {...any} objects - the objects to translate
 * @return {any} the translated object, or a list of translated objects
 * @alias module:modeling/transforms.translateY
 */
export declare const translateY: (offset: number, ...objects: any[]) => any;
/**
 * Translate the given objects along the Z axis using the given options.
 * @param {number} offset - Z offset of which to translate the geometries
 * @param {...any} objects - the objects to translate
 * @return {any} the translated object, or a list of translated objects
 * @alias module:modeling/transforms.translateZ
 */
export declare const translateZ: (offset: number, ...objects: any[]) => any;
